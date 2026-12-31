export interface CatalogInnerService {
  title: string;
  slug: string;
  desc: string;
  seoTitle: string;
  metaDescription: string;
}

export interface CatalogMainService {
  title: string;
  slug: string;
  aliases?: string[];
  desc: string;
  introParagraphs?: string[];
  bulletPoints?: string[];
  seoTitle: string;
  metaDescription: string;
  innerServices: CatalogInnerService[];
}

const makeInner = (
  title: string,
  slug: string,
  parentTitle: string
): CatalogInnerService => ({
  title,
  slug,
  desc: `Explore our ${title} solutions and client projects under ${parentTitle}.`,
  seoTitle: `${title} | ${parentTitle} | CrevionAds`,
  metaDescription: `Professional ${title} services by CrevionAds. View our ${title} projects, results, and tailored ${parentTitle.toLowerCase()} solutions.`,
});

export const SERVICES_CATALOG: CatalogMainService[] = [
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    aliases: ["marketing"],
    desc: "Our digital marketing services help businesses improve online visibility, reach relevant audiences and generate business opportunities through strategic digital campaigns.",
    introParagraphs: [
      "Our digital marketing services help businesses improve online visibility, reach relevant audiences and generate business opportunities through strategic digital campaigns.",
      "We develop marketing campaigns based on business objectives, target audiences and market requirements.",
    ],
    bulletPoints: [
      "Search Engine Optimisation (SEO)",
      "Google Ads Management",
      "Meta Ads Management",
      "Social Media Marketing",
      "Local SEO",
      "Google Business Profile Optimisation",
      "Lead Generation Campaigns",
      "Search Engine Marketing",
      "Online Brand Promotion",
      "Digital Marketing Strategy",
    ],
    seoTitle: "Digital Marketing Services in Kerala | CrevionAds",
    metaDescription:
      "Full-service digital marketing by CrevionAds: SEO, Google Ads, Meta Ads, Social Media Marketing, Local SEO, and Lead Generation.",
    innerServices: [
      makeInner("Search Engine Optimisation (SEO)", "search-engine-optimisation-seo", "Digital Marketing"),
      makeInner("Google Ads Management", "google-ads-management", "Digital Marketing"),
      makeInner("Meta Ads Management", "meta-ads-management", "Digital Marketing"),
      makeInner("Social Media Marketing", "social-media-marketing", "Digital Marketing"),
      makeInner("Local SEO", "local-seo", "Digital Marketing"),
      makeInner("Lead Generation", "lead-generation", "Digital Marketing"),
    ],
  },
  {
    title: "Website Development",
    slug: "website-development",
    aliases: ["web-development", "web-design"],
    desc: "We design and develop professional websites that help businesses establish a strong online presence and connect with their customers.",
    introParagraphs: [
      "We design and develop professional websites that help businesses establish a strong online presence and connect with their customers.",
      "We focus on responsive layouts, user-friendly navigation, performance and SEO-friendly website structures.",
    ],
    bulletPoints: [
      "Business Website Development",
      "Corporate Website Development",
      "Ecommerce Website Development",
      "WordPress Website Development",
      "Shopify Store Development",
      "Custom Web Application Development",
      "Responsive Website Design",
      "Website Redesign and Maintenance",
      "Landing Page Development",
    ],
    seoTitle: "Website Development Agency in Kerala | CrevionAds",
    metaDescription:
      "Business websites, e-commerce, WordPress, Shopify, custom web development, and website maintenance by CrevionAds.",
    innerServices: [
      makeInner("Business Website Development", "business-website-development", "Website Development"),
      makeInner("E-commerce Development", "ecommerce-development", "Website Development"),
      makeInner("WordPress Development", "wordpress-development", "Website Development"),
      makeInner("Shopify Development", "shopify-development", "Website Development"),
      makeInner("Custom Web Development", "custom-web-development", "Website Development"),
      makeInner("Website Maintenance", "website-maintenance", "Website Development"),
    ],
  },
  {
    title: "Software Development",
    slug: "software-development",
    aliases: ["app-development", "app-develop"],
    desc: "We develop custom software solutions that help businesses simplify operations, improve productivity and manage their daily activities efficiently.",
    introParagraphs: [
      "We develop custom software solutions that help businesses simplify operations, improve productivity and manage their daily activities efficiently.",
      "Whether you are a startup or an established organisation, we develop software around your specific business requirements.",
    ],
    bulletPoints: [
      "Custom Business Software Development",
      "ERP Software Development",
      "CRM Software Development",
      "Business Management Software",
      "Inventory Management Systems",
      "Billing and Accounting Software",
      "Workflow Automation",
      "Web-Based Applications",
      "Enterprise Software Solutions",
    ],
    seoTitle: "Custom Software & App Development | CrevionAds",
    metaDescription:
      "Custom software solutions, ERP, CRM, business management software, mobile apps, and web applications by CrevionAds.",
    innerServices: [
      makeInner("Custom Software Solutions", "custom-software-solutions", "Software Development"),
      makeInner("ERP Development", "erp-development", "Software Development"),
      makeInner("CRM Development", "crm-development", "Software Development"),
      makeInner("Business Management Software", "business-management-software", "Software Development"),
      makeInner("Mobile App Development", "mobile-app-development", "Software Development"),
      makeInner("Web Applications", "web-applications", "Software Development"),
    ],
  },
  {
    title: "Branding & Creative Design",
    slug: "branding-creative-design",
    aliases: ["branding", "graphic-design", "ux-ui-design"],
    desc: "Build a recognisable and consistent brand identity with our creative and branding services.",
    introParagraphs: [
      "Build a recognisable and consistent brand identity with our creative and branding services.",
      "We help businesses communicate their identity through professional design and creative content. From brand identity to digital creatives, we help maintain consistency across your business communication.",
    ],
    bulletPoints: [
      "Brand Identity Design",
      "Logo Design",
      "Brand Strategy",
      "Social Media Creatives",
      "Marketing Posters and Banners",
      "Promotional Video Production",
      "Corporate Design Materials",
      "Creative Content Development",
      "Product and Business Promotional Videos",
    ],
    seoTitle: "Branding & Creative Design Agency | CrevionAds",
    metaDescription:
      "Logo design, brand identity, graphic design, social media creatives, brochure & catalogue design, and packaging design.",
    innerServices: [
      makeInner("Logo Design", "logo-design", "Branding & Creative Design"),
      makeInner("Brand Identity", "brand-identity", "Branding & Creative Design"),
      makeInner("Graphic Design", "graphic-design", "Branding & Creative Design"),
      makeInner("Social Media Creatives", "social-media-creatives", "Branding & Creative Design"),
      makeInner("Brochure & Catalogue Design", "brochure-catalogue-design", "Branding & Creative Design"),
      makeInner("Packaging Design", "packaging-design", "Branding & Creative Design"),
    ],
  },
  {
    title: "Video Production",
    slug: "video-production",
    desc: "High-impact promotional, product, corporate, and AI-powered video production.",
    introParagraphs: [
      "High-impact promotional, product, corporate, and AI-powered video production tailored for digital growth and brand storytelling.",
    ],
    bulletPoints: [
      "Promotional Videos",
      "Social Media Reels",
      "Video Editing",
      "AI Video Production",
      "Product Videos",
      "Corporate Videos",
    ],
    seoTitle: "Video Production & Reels Agency | CrevionAds",
    metaDescription:
      "Promotional videos, social media reels, video editing, AI video production, product videos, and corporate videos by CrevionAds.",
    innerServices: [
      makeInner("Promotional Videos", "promotional-videos", "Video Production"),
      makeInner("Social Media Reels", "social-media-reels", "Video Production"),
      makeInner("Video Editing", "video-editing", "Video Production"),
      makeInner("AI Video Production", "ai-video-production", "Video Production"),
      makeInner("Product Videos", "product-videos", "Video Production"),
      makeInner("Corporate Videos", "corporate-videos", "Video Production"),
    ],
  },
  {
    title: "AI & Automation",
    slug: "ai-automation",
    aliases: ["ai-and-automation"],
    desc: "We help businesses explore AI-powered solutions and automation to improve productivity and simplify repetitive business processes.",
    introParagraphs: [
      "We help businesses explore AI-powered solutions and automation to improve productivity and simplify repetitive business processes.",
      "We focus on practical AI applications that support business operations and customer communication.",
    ],
    bulletPoints: [
      "AI Business Automation",
      "AI Chatbot Development",
      "AI Agent Development",
      "Workflow Automation",
      "Business Process Automation",
      "AI-Powered Business Tools",
      "Intelligent Customer Support Solutions",
      "Automated Lead Management",
    ],
    seoTitle: "AI & Business Automation Solutions | CrevionAds",
    metaDescription:
      "AI agent development, business process automation, AI chatbots, workflow automation, and system integration by CrevionAds.",
    innerServices: [
      makeInner("AI Agent Development", "ai-agent-development", "AI & Automation"),
      makeInner("Business Process Automation", "business-process-automation", "AI & Automation"),
      makeInner("AI Chatbots", "ai-chatbots", "AI & Automation"),
      makeInner("Workflow Automation", "workflow-automation", "AI & Automation"),
      makeInner("AI-powered Creative Solutions", "ai-powered-creative-solutions", "AI & Automation"),
      makeInner("System Integration", "system-integration", "AI & Automation"),
    ],
  },
];

export const ALL_CATALOG_SERVICE_TITLES: string[] = SERVICES_CATALOG.flatMap((main) => [
  main.title,
  ...main.innerServices.map((inner) => inner.title),
]);

export const findCatalogServiceBySlug = (slug?: string) => {
  if (!slug) return null;
  const s = slug.toLowerCase();

  for (const main of SERVICES_CATALOG) {
    if (main.slug === s || main.aliases?.includes(s)) {
      return {
        ...main,
        parentService: null,
        subServices: main.innerServices,
      };
    }
    const inner = main.innerServices.find((sub) => sub.slug === s);
    if (inner) {
      return {
        ...inner,
        parentService: { title: main.title, slug: main.slug },
        subServices: [],
      };
    }
  }
  return null;
};

