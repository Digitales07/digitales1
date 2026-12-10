import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/RegionalLink";
import { ArrowRight, CheckCircle, Sparkle } from "@phosphor-icons/react/dist/ssr";
import CircuitBackground from "@/components/ui/CircuitBackground";
import ToolPlatformLogo from "@/components/services/ToolPlatformLogo";

const serviceSlugs = [
  "seo",
  "digital-media-buying",
  "social-media-marketing",
  "digital-pr-influencer",
  "web-app-development",
  "enterprise-software",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

type InlineLinkSimple = { phrase: string; href: string };
// Plain text, or text with inline links (each link wraps the first match of its phrase).
type Rich = string | { text: string; links: InlineLinkSimple[] };

type SectionImage = { src: string; alt: string };

type SectionBlock = {
  heading: string;
  paragraphs: Rich[];
  bullets?: Rich[];
  items?: { title: string; body: string }[];
  photos?: SectionImage[];
};

type ToolLogo = {
  name: string;
  icon?: string;
  accent?: string;
};

type InlineLink = {
  phrase: string;
  href: string;
  paragraphIndex?: number;
};

type ServiceContent = {
  title: string;
  headline: string;
  answerParagraphs: string[];
  answerLink?: InlineLink;
  quote?: string;
  whyTitle?: string;
  whyItems?: string[];
  servicesTitle: string;
  services: string[];
  blocks?: SectionBlock[];
  toolsTitle?: string;
  tools?: ToolLogo[];
  ctaHeading: string;
  ctaParagraphs?: Rich[];
  ctaLabel: string;
  ctaHref: string;
  // Optional parts used by the rewritten SEO pages. A page with "order" renders these
  // sections in that order; pages without it keep the original layout.
  eyebrow?: string;
  heroButtons?: { label: string; href: string }[];
  intro?: { heading: string; paragraphs: Rich[]; image?: SectionImage };
  servicesHeading?: string;
  servicesIntro?: string;
  serviceItems?: { title: string; body: Rich }[];
  servicesCta?: boolean;
  features?: { heading: string; intro: Rich; bullets: Rich[]; image?: SectionImage }[];
  platforms?: { heading: string; rows: { name: string; icon: string; text: Rich }[] };
  process?: { heading: string; steps: Rich[] };
  results?: {
    heading: string;
    featured?: {
      label: string;
      title: string;
      body: string;
      image: SectionImage;
      href: string;
      stats: { value: string; label: string }[];
    };
    cases?: {
      client: string;
      title: string;
      category: string;
      result: string;
      resultLabel: string;
      image: SectionImage;
      href: string;
    }[];
    buttons: { label: string; href: string }[];
  };
  industries?: { heading: string; items: string[] };
  toolsHeading?: string;
  faqs?: { heading: string; items: { q: string; a: Rich }[] };
  schema?: { name: string; serviceType: string; description: string };
  order?: string[];
};

const serviceContent: Record<ServiceSlug, ServiceContent> = {
  seo: {
    title: "SEO",
    headline: "Be Found. Be Chosen. Own the Search Results.",
    answerParagraphs: [
      "Digitales provides search engine optimisation services for businesses across Pakistan, the UK, and the USA. We build SEO programmes that earn organic visibility, attract high-intent traffic, and deliver compounding returns - through technical audits, content strategy, link building, and local SEO.",
    ],
    answerLink: { phrase: "earn organic visibility", href: "/services/social-media-marketing" },
    quote:
      "Good SEO does not chase the algorithm. It builds the kind of digital authority that algorithms are designed to reward.",
    whyTitle: "Why SEO",
    whyItems: [
      "Generates high-intent leads at significantly lower cost per acquisition than paid channels",
      "Builds long-term brand authority and domain trust that cannot be replicated quickly",
      "Delivers compounding returns - rankings earned today continue driving traffic for years",
      "Positions your brand as the credible, expert answer to your customers' most important questions",
    ],
    servicesTitle: "Our SEO Services",
    services: [
      "Technical SEO Audits & Remediation",
      "On-Page Optimisation - Meta, Headers, Structured Content",
      "Content Strategy & Production",
      "Authority Link Building Campaigns",
      "Local SEO & Google Business Profile Optimisation",
      "Performance Tracking, Reporting & Strategy Reviews",
    ],
    blocks: [
      {
        heading: "How We Build Rankings That Last",
        paragraphs: [
          "Most agencies chase positions. We build the underlying authority that earns them.",
          "Our process begins with a full technical and competitive audit - understanding what is holding your site back, where your competitors are winning, and which opportunities are within reach in the next 90 days. From there, we build a programme structured around three compounding pillars:",
          "Foundation - We eliminate every technical barrier standing between your site and full crawlability: site speed, indexation errors, structured data, Core Web Vitals, and mobile performance. Search engines cannot rank what they cannot understand.",
          "Content - We map your target queries to searcher intent, then produce content designed to answer those questions with more depth, clarity, and authority than anything currently ranking. Every piece earns its place on the page.",
          "Authority - We build links that move the needle - earned placements on relevant, high-authority publications, not directory submissions or link farms. Domain authority takes time to build and cannot be faked; we treat it accordingly.",
        ],
      },
      {
        heading: "What Good SEO Actually Looks Like",
        paragraphs: [
          "Not vanity metrics. Not rank reports filed away and forgotten. The outcomes we track are the ones that affect your business:",
          "Organic sessions from people actively searching for YOU!",
          "Leads and enquiries attributed to organic search",
          "Share of voice against your named competitors",
          "Revenue influenced by non-paid traffic",
          "Every client receives a monthly strategy review - not just a dashboard. We explain what moved, why it moved, and what we are doing next. Transparency is not optional; it is how trust is built.",
        ],
      },
    ],
    toolsTitle: "Tools & Platforms We Use",
    tools: [
      { name: "SEMrush", icon: "/Images/tools/semrush.svg" },
      { name: "Ahrefs", icon: "/Images/tools/ahrefs.png", accent: "#FF8800" },
      { name: "Moz", icon: "/Images/tools/moz.png", accent: "#1B70F0" },
      { name: "Screaming Frog", icon: "/Images/tools/screaming-frog.png", accent: "#7DBA2F" },
      { name: "Google Search Console", icon: "/Images/tools/google-search-console.svg" },
      { name: "Google Analytics 4", icon: "/Images/tools/google-analytics.svg" },
    ],
    ctaHeading: "Want to see where you rank today - and where you should be?",
    ctaLabel: "Run a Free Audit →",
    ctaHref: "/free-audit",
  },
  "digital-media-buying": {
    title: "Digital Media Buying",
    eyebrow: "Digital Media Buying · Google Ads · Meta Ads · Pakistan · UK · USA",
    headline: "Digital Media Buying That Delivers Maximum Return and Minimum Wasted Spend",
    answerParagraphs: [
      "Digitales is a digital media buying agency in Pakistan, with teams in Lahore, the UK and the USA. We plan, launch and optimise paid campaigns on Google, Meta, TikTok, LinkedIn, YouTube and programmatic networks, and we judge every campaign by cost per lead and return on ad spend (ROAS), not clicks or impressions.",
    ],
    heroButtons: [
      { label: "Book a Media Audit", href: "/contact" },
      { label: "See Our Results", href: "/portfolio" },
    ],
    intro: {
      heading: "What Is Digital Media Buying?",
      paragraphs: [
        "Digital media buying is the planning, buying and managing of paid ad space across search engines, social platforms, video and display networks. Done well, it puts your offer in front of people who are ready to act, at a cost you can predict and measure.",
        "As a media buying agency, Digitales handles the full cycle: audience research, budget planning, ad creative, campaign setup, tracking and weekly optimisation. You get one team accountable for spend and results, instead of separate freelancers for Google and Meta.",
        "We run paid media for NGOs, universities, healthcare brands, e-commerce stores and B2B companies across Pakistan, the Gulf, the UK and the USA.",
      ],
      image: { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=75", alt: "Paid media dashboard showing campaign performance" },
    },
    servicesTitle: "",
    services: [],
    servicesHeading: "Our Digital Media Buying Services",
    servicesIntro: "Six capabilities, managed as one plan, so budget moves to whichever channel brings the best return.",
    serviceItems: [
      {
        title: "Paid Social Advertising",
        body: "Facebook, Instagram, TikTok, LinkedIn and X campaigns built around audience, offer and creative testing. Ideal for lead generation, online sales and fundraising.",
      },
      {
        title: "Search Engine Marketing (Google Ads & Microsoft Ads)",
        body: "Search, Shopping and Performance Max campaigns that reach people already searching for what you sell. We manage keywords, bids and negative keywords every week.",
      },
      {
        title: "Programmatic & Display Advertising",
        body: "Banner and native ads bought across quality websites and apps, targeted by audience, context and location, with frequency caps to control spend.",
      },
      {
        title: "Video Advertising (YouTube & Connected TV)",
        body: "Skippable, in-feed and Shorts ads on YouTube, plus connected TV placements, to build awareness and grow your retargeting audiences.",
      },
      {
        title: "Retargeting & Remarketing",
        body: "Ads that bring back people who viewed a page, started a form or left a cart. These are usually the cheapest conversions in any account.",
      },
      {
        title: "Audience Segmentation & Lookalike Modelling",
        body: "We build audiences from your customer lists, website data and engagement, then find new people who look like your best customers.",
      },
    ],
    servicesCta: true,
    features: [
      {
        heading: "A Google Ads Agency That Starts with Search Intent",
        intro: {
          text: "People searching on Google have already told you what they want. As a Google Ads agency, we turn that intent into enquiries and sales with tight keyword targeting, clear ad copy and landing pages that match the search.",
          links: [{ phrase: "landing pages", href: "/services/web-app-development" }],
        },
        bullets: [
          "Search campaigns: high-intent keywords, with negative keywords reviewed every week.",
          "Performance Max and Shopping: for e-commerce stores and lead generation.",
          "YouTube and Demand Gen: to build awareness and remarketing lists.",
          "Accurate tracking: GA4, Google Tag Manager and enhanced conversions, so Smart Bidding learns from real results.",
        ],
        image: { src: "https://images.unsplash.com/photo-1586125674857-4eb86880905d?auto=format&fit=crop&w=1600&q=75", alt: "Google search results on a laptop screen" },
      },
      {
        heading: "A Meta Ads Agency That Tests Creative Every Week",
        intro:
          "On Facebook and Instagram, the creative does most of the targeting. Our Meta Ads agency team produces and tests new hooks, formats and offers every week, then moves budget to the ads with the lowest cost per result.",
        bullets: [
          "Lead campaigns: instant forms, Messenger and click-to-WhatsApp ads for service businesses and NGOs.",
          "Sales campaigns: Advantage+ shopping and catalogue ads for online stores.",
          "Retargeting: across Facebook, Instagram and the Audience Network.",
          "Server-side tracking: Meta Pixel plus Conversions API, for accurate reporting after iOS privacy changes.",
        ],
        image: { src: "https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1?auto=format&fit=crop&w=1600&q=75", alt: "Facebook, Instagram and other social apps on a smartphone" },
      },
    ],
    blocks: [
      {
        heading: "The Math Behind the Momentum: Strategy Over Spend",
        paragraphs: [
          "Spending more is easy. Spending well takes a plan. Before any campaign goes live, we work backwards from your numbers: what a customer or donor is worth, what you can afford to pay to win one, and how much budget each channel needs to hit that target.",
          "Then we track it properly. Server-side tracking (Meta Conversions API and Google enhanced conversions) records the conversions that browser pixels miss, so the bidding algorithms optimise on real results. Every week we test creative and audiences, cut what is not working and scale what is.",
        ],
      },
      {
        heading: "Why Paid Media, Done Right, Is Your Fastest Growth Channel",
        paragraphs: [],
        bullets: [
          "Qualified attention on demand: reach buyers the day a campaign goes live, not months later.",
          "The right audience at the right moment: target by search intent, interests and behaviour when people are ready to act.",
          "Scales with your budget: when a campaign is profitable, more budget brings more results.",
          "Measurable return: every rupee, pound or dollar is tracked to leads, sales or donations.",
          {
            text: "Data that improves everything else: ad results show which messages and offers work, which strengthens your SEO, social media and website content.",
            links: [
              { phrase: "SEO", href: "/services/seo" },
              { phrase: "social media", href: "/services/social-media-marketing" },
            ],
          },
        ],
      },
      {
        heading: "The Digitales Edge",
        paragraphs: [],
        items: [
          {
            title: "Algorithmic Fluency",
            body: "Google and Meta bidding systems reward clean data and clear signals. We structure accounts and tracking so the algorithms work for you, not against you.",
          },
          {
            title: "No Vanity Metrics",
            body: "We report on customer acquisition cost (CAC), cost per lead and ROAS. Clicks and impressions are shown for context, never as the goal.",
          },
          {
            title: "Creative-Led Performance",
            body: "Our in-house designers and copywriters build ad creative for each platform, and every new ad is tested against the current best performer.",
          },
        ],
      },
    ],
    results: {
      heading: "Media Buying Results: 63% Lower Cost per Acquisition",
      featured: {
        label: "Media Buying · NGO & Charity",
        title: "Alkhidmat Foundation — Paid Media",
        body: "We brought Alkhidmat Foundation's cost per acquisition down to $4.40 against a $12.00 target, 63% lower, across campaigns in Pakistan, the Gulf and Europe.",
        image: {
          src: "/digitales web/images/Portfolio/1.jpg",
          alt: "Alkhidmat Foundation Ramadan campaign ads created by Digitales",
        },
        href: "/portfolio/alkhidmat-ramadan",
        stats: [
          { value: "63%", label: "Lower CPA than target" },
          { value: "2x", label: "Higher conversion rate vs the prior year" },
          { value: "4.75%", label: "Overall conversion rate across markets" },
        ],
      },
      cases: [
        {
          client: "University of Lahore",
          title: "Spring Admission Campaign",
          category: "Education · Media Buying",
          result: "Full-funnel intake",
          resultLabel: "Paid social + search admission drive",
          image: { src: "/digitales web/images/Portfolio/2.jpg", alt: "University of Lahore spring admission campaign by Digitales" },
          href: "/portfolio/uol-spring-admission",
        },
        {
          client: "UCMD",
          title: "MBBS & BDS Admission Webinar",
          category: "Education · Paid Social",
          result: "Lead-gen webinar",
          resultLabel: "Registration & conversion campaign",
          image: { src: "/digitales web/images/Portfolio/3.jpg", alt: "UCMD MBBS and BDS admission webinar campaign by Digitales" },
          href: "/portfolio/ucmd-mbbs-bds",
        },
      ],
      buttons: [{ label: "View All Case Studies", href: "/portfolio" }],
    },
    process: {
      heading: "How Our Media Buying Process Works",
      steps: [
        {
          text: "Free media audit: we review your ad accounts, tracking and landing pages, and show where budget is being wasted.",
          links: [{ phrase: "Free media audit", href: "/free-audit" }],
        },
        "Tracking setup: we fix or install GA4, Google Tag Manager, Meta Pixel and Conversions API before scaling spend.",
        "Strategy and budget plan: we set your target cost per lead or ROAS and split budget across channels.",
        "Launch: campaigns, creative and audiences go live.",
        "Optimise and report: weekly optimisation, and a monthly report on spend, leads, CPA and ROAS.",
      ],
    },
    toolsTitle: "Proven technology behind every outcome.",
    toolsHeading: "Ad Platforms We Manage",
    tools: [
      { name: "Google Ads", icon: "/Images/tools/google-ads.svg" },
      { name: "Meta Ads (Facebook & Instagram)", icon: "/Images/tools/meta-icon.svg" },
      { name: "TikTok Ads", icon: "/Images/tools/tiktok-icon.svg" },
      { name: "LinkedIn Ads", icon: "/Images/tools/linkedin-icon.svg" },
      { name: "Microsoft Advertising (Bing)", icon: "/Images/tools/bing.svg" },
      { name: "YouTube", icon: "/Images/tools/youtube-icon.svg" },
    ],
    faqs: {
      heading: "Digital Media Buying FAQs",
      items: [
        {
          q: "What is digital media buying?",
          a: "Digital media buying is the planning, buying and managing of paid ad placements on platforms such as Google, Facebook, Instagram, TikTok, YouTube and programmatic networks. A media buying agency sets the budget, builds the campaigns and optimises them to lower your cost per lead or sale.",
        },
        {
          q: "Are you a Google Ads agency or a Meta Ads agency?",
          a: "Both. Digitales manages Google Ads and Meta Ads in one plan, alongside TikTok, LinkedIn, YouTube and programmatic campaigns, so budget moves to whichever channel gives the best return.",
        },
        {
          q: "How much does digital media buying cost?",
          a: {
            text: "There are two parts: your ad budget, which is spent on the ad platforms, and our management fee. We quote the fee after a free media audit, once we know your goals, channels and budget.",
            links: [{ phrase: "free media audit", href: "/free-audit" }],
          },
        },
        {
          q: "What budget do I need to start?",
          a: "It depends on your market and your goal. During the audit we recommend a budget that gives each campaign enough data to optimise, and we will tell you plainly if a channel needs more budget than you have.",
        },
        {
          q: "How soon will I see results?",
          a: "Search ads can bring enquiries within the first week. Most campaigns need 2–4 weeks of data to optimise fully, and results keep improving with weekly testing.",
        },
        {
          q: "Do you run ad campaigns outside Pakistan?",
          a: "Yes. We manage campaigns for clients in Pakistan, the UK, the USA, the Gulf and Europe, with targeting by country, city and language.",
        },
        {
          q: "What is included in the free media audit?",
          a: "We review your ad accounts, conversion tracking and landing pages, then send a short report showing wasted spend, missed opportunities and the quickest wins.",
        },
      ],
    },
    schema: {
      name: "Digital Media Buying",
      serviceType: "Digital media buying and paid advertising management",
      description:
        "Digital media buying services from Digitales: Google Ads, Meta Ads, TikTok, LinkedIn, YouTube and programmatic campaigns managed against cost per lead and ROAS.",
    },
    ctaHeading: "Let Us Audit Your Current Ad Spend and Show You Where Returns Are Being Left on the Table",
    ctaParagraphs: [
      {
        text: "Book a free media audit with our digital media buying team. Whether you need a Google Ads agency, a Meta Ads agency or both, we will show you where your next leads and sales will come from.",
        links: [{ phrase: "free media audit", href: "/free-audit" }],
      },
    ],
    ctaLabel: "Book a Media Audit",
    ctaHref: "/contact",
    order: ["intro", "services", "feature:0", "feature:1", "block:0", "results", "block:1", "block:2", "process", "tools", "faq"],
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    headline: "Social Media Marketing Agency in Pakistan That Turns Followers Into Customers",
    answerParagraphs: [
      "Digitales is a social media marketing agency in Pakistan, with teams in Lahore, the UK and the USA. We plan, create and manage social media for brands that want more than likes: more enquiries, more sales and a community that keeps coming back.",
    ],
    heroButtons: [
      { label: "Start a Conversation", href: "/contact" },
      { label: "Get a Free Social Media Audit", href: "/free-audit" },
    ],
    intro: {
      heading: "Social Media Marketing Services Built Around Revenue",
      paragraphs: [
        "Your social channels are your storefront, your customer service desk and your reputation, all at once. Beautiful posts that do not move sales are a cost, not an investment.",
        {
          text: "Our social media marketing services connect strategy, content, community and paid social into one plan. Every post has a job, whether that is reach, trust or a lead, and every month we report on which ones did it.",
          links: [{ phrase: "paid social", href: "/services/digital-media-buying" }],
        },
      ],
      image: { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=75", alt: "Marketing team planning social media content together" },
    },
    servicesTitle: "",
    services: [],
    servicesHeading: "What Our Social Media Marketing Agency Does for You",
    serviceItems: [
      {
        title: "Social Media Strategy and Channel Planning",
        body: "We study your audience and competitors, then choose the right platforms and build a content plan for each. LinkedIn buyers and TikTok viewers think differently, so they get different content.",
      },
      {
        title: "Content Creation and Creative Production",
        body: "Short-form video, Reels, carousels, graphics and captions written for your market, in English, Urdu or both. Designed to stop the scroll and carry your brand.",
      },
      {
        title: "Community Management and Engagement",
        body: "Our team replies to comments, messages and mentions on time, so questions become conversations and conversations become customers.",
      },
      {
        title: "Paid Social Advertising",
        body: "Meta, TikTok and LinkedIn ad campaigns that put your best content in front of the right buyers, tracked to cost per lead and return on ad spend.",
      },
      {
        title: "Reporting and Optimisation",
        body: "A clear monthly report on reach, engagement, leads and sales, plus what we will change next month and why.",
      },
    ],
    platforms: {
      heading: "Social Media Services for Every Major Platform",
      rows: [
        { name: "Facebook", icon: "/Images/tools/facebook.svg", text: "Page management, community groups, lead-generation ads" },
        {
          name: "Instagram",
          icon: "/Images/tools/instagram-icon.svg",
          text: {
            text: "Reels, Stories, carousels, influencer collaborations, shopping posts",
            links: [{ phrase: "influencer collaborations", href: "/services/digital-pr-influencer" }],
          },
        },
        { name: "TikTok", icon: "/Images/tools/tiktok-icon.svg", text: "Trend-led short videos, creator partnerships, TikTok ads" },
        { name: "LinkedIn", icon: "/Images/tools/linkedin-icon.svg", text: "Founder and company content, thought leadership, B2B lead ads" },
        { name: "YouTube", icon: "/Images/tools/youtube-icon.svg", text: "Shorts, channel optimisation, video ads" },
        { name: "X", icon: "/Images/tools/x.svg", text: "Real-time updates, brand voice, customer replies" },
      ],
    },
    process: {
      heading: "How We Run Your Social Media",
      steps: [
        "Free social audit: we review your profiles, content, competitors and current results.",
        "Strategy: goals, audience, platforms, content pillars and posting schedule.",
        "Content production: a monthly calendar of posts and videos, shared for your approval.",
        "Publish and engage: we post, reply and manage your community every day.",
        "Report and improve: monthly results and the changes we will make next.",
      ],
    },
    blocks: [
      {
        heading: "Turn Communication Into Capital",
        paragraphs: [
          {
            text: "Posting without a plan does not build a brand. As a full-service digital marketing agency, Digitales links your social media to SEO, paid media and your website, so the attention you earn on social turns into traffic, leads and sales.",
            links: [
              { phrase: "digital marketing agency", href: "/" },
              { phrase: "SEO", href: "/services/seo" },
              { phrase: "your website", href: "/services/web-app-development" },
            ],
          },
        ],
        bullets: [
          "One team for strategy, content, ads and reporting",
          "Content made for Pakistani, Gulf, UK and US audiences",
          "Clear monthly reporting tied to business goals",
        ],
        photos: [
          { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80", alt: "Marketing team planning a social media strategy on a whiteboard" },
          { src: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1600&q=80", alt: "Social media apps on a smartphone screen" },
        ],
      },
    ],
    industries: {
      heading: "Brands We Help Grow on Social Media",
      items: [
        "NGOs and charities",
        "Universities and schools",
        "Healthcare and clinics",
        "Retail and e-commerce",
        "Fashion",
        "B2B and technology",
      ],
    },
    faqs: {
      heading: "Social Media Marketing FAQs",
      items: [
        {
          q: "What does a social media marketing agency do?",
          a: "A social media marketing agency plans your strategy, creates content, manages your community and runs paid social ads. Digitales handles all four and reports every month on reach, engagement, leads and sales.",
        },
        {
          q: "How much do social media marketing services cost in Pakistan?",
          a: "Cost depends on the number of platforms, posts and videos per month, and whether paid ads are included. We share a clear monthly quote after a free social media audit.",
        },
        {
          q: "Which social media services do you offer?",
          a: {
            text: "Our social media services include strategy, content creation, video production, community management, influencer collaborations, paid social advertising and monthly reporting.",
            links: [{ phrase: "influencer collaborations", href: "/services/digital-pr-influencer" }],
          },
        },
        {
          q: "Which platforms do you manage?",
          a: "Facebook, Instagram, TikTok, LinkedIn, YouTube and X. We recommend the platforms that fit your audience rather than being on all of them.",
        },
        {
          q: "Why choose a social media marketing agency in Pakistan?",
          a: "A local team understands Pakistani audiences, languages and buying habits, and costs less than agencies abroad. Digitales also has teams in the UK and USA for brands targeting international markets.",
        },
        {
          q: "How long before social media marketing shows results?",
          a: "Engagement usually improves within the first month. Steady growth in followers, leads and sales typically builds over 3-6 months of consistent posting and optimisation.",
        },
      ],
    },
    schema: {
      name: "Social Media Marketing Services",
      serviceType: "Social media marketing",
      description:
        "Social media marketing services from Digitales, a social media marketing agency in Pakistan: strategy, content creation, community management and paid social on Facebook, Instagram, TikTok, LinkedIn, YouTube and X.",
    },
    ctaHeading: "Ready to Turn Your Social Presence Into a Commercial Asset?",
    ctaParagraphs: [
      "Talk to a social media marketing agency that measures success in leads and sales. Book a free call and we will show you what your social channels could be doing.",
    ],
    ctaLabel: "Start a Conversation",
    ctaHref: "/contact",
    order: ["intro", "services", "platforms", "process", "block:0", "industries", "faq"],
  },
  "digital-pr-influencer": {
    title: "Digital PR & Influencer",
    headline: "Shape Perception. Build Authority. Own the Narrative.",
    answerParagraphs: [
      "Digitales delivers high-impact digital PR and creator-led marketing strategies for ambitious brands seeking undeniable credibility, cultural relevance, and dominant media coverage. We secure top-tier press placements, orchestrate hyper-targeted influencer movements, protect corporate reputations, and position our clients as the definitive authorities in their fields across Pakistan, the UK, and the USA markets.",
      "Navigating this complex trust landscape requires an international, highly nuanced approach. The media mechanics of securing high-tier thought leadership in London or New York differ vastly from driving mass-market behavioral shifts across Pakistan's rapidly expanding digital mainstream. At Digitales, we possess a deep, cross-border understanding of media psychology and creator economics. We know how to translate a corporate milestone into an unignorable journalistic angle, and we know exactly how to align a brand with digital creators who share genuine alignment with your target demographic.",
    ],
    answerLink: { phrase: "Digitales", href: "/" },
    servicesTitle: "Our Services",
    services: [
      "Press Release Strategy, Writing & Distribution",
      "Media Outreach & Journalist Relationship Management",
      "Thought Leadership Content Creation",
      "Influencer Campaign Strategy & Execution",
      "Crisis Communication Planning & Management",
      "Online Reputation Monitoring & Response",
    ],
    blocks: [
      {
        heading: "What We Do",
        paragraphs: [
          "The Validation Variable: Blending Classic PR with Digital Precision.",
          "The classic PR playbook isn’t dead - it’s just being reimagined. While many completely abandon the foundational, relationship-driven practices that built the industry, and traditional entities fail to grasp the mechanics of digital acceleration, Digitales operates firmly at the intersection of both worlds.",
          "We understand that true market authority requires a dual approach. You cannot achieve dominant brand equity by choosing between traditional institutional credibility and digital velocity; you must master both.",
          "Amplified by Modern Digital Acceleration",
          "Once the foundational print and broadcast placements are secured, our digital engine takes over to maximize their value. We don't let a brilliant newspaper profile or TV appearance fade away after 24 hours. We translate that established credibility into lasting digital assets - re-architecting the coverage for top-tier digital newsrooms, high-authority online editorial features, and targeted creator networks.",
          "By pairing the undeniable prestige of traditional press with advanced digital tracking, strategic link-building, and localized creator alignment, we ensure your offline authority fuels your online growth. This unified strategy turns public relations into an ironclad, cross-platform asset that protects your reputation, dominates search results, and scales your business.",
        ],
      },
    ],
    ctaHeading: "Your Brand Deserves to Be Talked About - For the Right Reasons.",
    ctaParagraphs: [
      "In an over-saturated market, silence is the greatest threat to your business growth. If your target audience, industry peers, and the global media are not actively discussing your innovations, you are conceding your authority to competitors who are willing to command the spotlight. You have built a remarkable organization; now it is time to build the undeniable credibility that matches it.",
      "Let us audit your current digital footprint, isolate the narrative angles your competitors are missing, and position your brand as the absolute authority in your industry.",
    ],
    ctaLabel: "Start Building Authority →",
    ctaHref: "/contact",
  },
  "web-app-development": {
    title: "Web & App Development",
    headline:
      "Your Digital Presence Is Your First Commercial Impression. Make It Count.",
    answerParagraphs: [
      "Digitales builds custom websites, mobile applications, and high-performance web platforms for growth-focused businesses across Pakistan, the UK, and the USA. We leverage cutting-edge technologies like React, Next.js, Laravel, Flutter, and WordPress to deliver lightning-fast, conversion-optimised digital products that directly serve your commercial objectives.",
      "We believe your website or mobile app shouldn’t just exist as an online brochure or a passive digital placeholder. In a global marketplace where attention is short and competition is fierce, your product is your brand's definitive handshake. If your platform suffers from sluggish load times, clunky navigation, or fragmented code, it isn't just underperforming - it is actively turning revenue away.",
      "We bridge the gap between stunning visual aesthetics and rigorous software engineering to build scalable, secure platforms designed for high-impact commercial performance.",
    ],
    answerLink: { phrase: "mobile applications", href: "/services/enterprise-software" },
    quote:
      "A website is not a brochure. It is a business tool.",
    blocks: [
      {
        heading: "Most businesses underestimate what their website is actually doing - or failing to do - every single day.",
        paragraphs: [
          "Your website is the destination every marketing channel points to. Every ad you run, every piece of content you publish, every referral you receive - all of it lands there.",
          "If that destination is slow, unclear, or difficult to navigate, you are not just losing visitors. You are losing the return on every other investment you have made to bring them there.",
          "A well-built digital product does the opposite. It loads fast, communicates clearly, guides visitors toward a decision, and converts at a rate that makes every other channel more profitable. It works while you sleep, handles objections before they are raised, and represents your brand with the same consistency a great salesperson would - without the variables.",
          "That is what we build. Not websites that look good in a portfolio. Websites and applications that perform in the real world.",
        ],
      },
    ],
    servicesTitle: "Our Services",
    services: [
      "Custom Website Development - Responsive, performance-engineered, bespoke",
      "We engineer responsive, performance-engineered, bespoke websites tailored to your exact operational requirements. Utilizing robust frameworks like Next.js and Laravel, or building clean, decoupled headless CMS architectures, we create custom web properties that offer complete design freedom, impenetrable security protocols, and unparalleled processing speeds.",
      "eCommerce Development - Shopify, WooCommerce, Magento",
      "We turn digital storefronts into high-yield transactional engines using Shopify, WooCommerce, and Magento. Our eCommerce architectures focus heavily on minimizing checkout friction, integrating secure localized and international payment gateways, optimizing multi-tier product databases, and building dynamic up-sell and cross-sell systems that instantly lift your average order value (AOV).",
      "Mobile App Development - Native iOS, Android, React Native",
      "We build high-performance native iOS and Android experiences alongside versatile React Native and Flutter applications. Our mobile products ensure seamless offline capabilities, fluid gesture tracking, real-time push notification frameworks, and clean data synchronization so your brand lives permanently and beautifully in your customer’s pocket.",
      "Web Application & SaaS Development",
      "We transform complex operational workflows into intuitive web applications and subscription-based software assets. From custom internal dashboards and inventory management engines to multi-tenant SaaS architectures, we build secure, cloud-hosted applications that handle heavy computing loads seamlessly while keeping your proprietary data safe.",
      "UX/UI Design & Prototyping",
      "Great software begins with deep human empathy. Our interface design team maps out frictionless user journeys through iterative wireframing, high-fidelity prototyping, and behavioral heat-map testing. We ensure your interface is not only stunning but completely accessible, driving users toward high-value interaction zones without cognitive fatigue.",
      "Maintenance, Hosting & Performance Optimisation",
      "A digital product is a living, breathing asset that requires continuous optimization. We provide reliable cloud hosting management, automated security patching, real-time uptime monitoring, and proactive code auditing. We ensure your platform scales effortlessly alongside your traffic surges, protecting your brand from unexpected downtime.",
    ],
    toolsTitle: "Tools & Platforms We Use",
    tools: [
      { name: "React", icon: "/Images/tools/react.svg" },
      { name: "Next.js", icon: "/Images/tools/nextjs-icon.svg" },
      { name: "Laravel", icon: "/Images/tools/laravel.svg" },
      { name: "Flutter", icon: "/Images/tools/flutter.svg" },
      { name: "WordPress", icon: "/Images/tools/wordpress-icon.svg" },
      { name: "Shopify", icon: "/Images/tools/shopify.svg" },
      { name: "WooCommerce", icon: "/Images/tools/woocommerce-icon.svg" },
      { name: "Magento", icon: "/Images/tools/magento.svg" },
    ],
    ctaHeading: "Your website should be your best-performing salesperson.",
    ctaLabel: "Let us build it →",
    ctaHref: "/contact",
  },
  "enterprise-software": {
    title: "Enterprise Software",
    headline: "Software That Fits Your Business - Not the Other Way Around.",
    answerParagraphs: [
      "Most enterprise software forces you to change your workflows, adjust your habits, and work around its limitations. We think that’s backwards. Your operations are unique, and your technology should be too. We design, build, and integrate custom enterprise software tailored specifically to your operational realities - allowing you to scale seamlessly, eliminate friction, and unlock your team’s true potential.",
      "We dive deep into your operational realities, mapping out your unique workflows, bottlenecks, and growth objectives. Whether you need to centralize chaotic data pipelines, liberate your team from repetitive manual tasks, or build an internal platform that connects global offices seamlessly, we engineer tailor-made digital ecosystems. The result is a robust, cloud-native infrastructure that operates as a natural extension of your business, giving you the agility to innovate, the security to protect your assets, and the scalability to thrive on your own terms.",
    ],
    answerLink: { phrase: "digital ecosystems", href: "/services/web-app-development", paragraphIndex: 1 },
    blocks: [
      {
        heading: "Why Choose Custom Enterprise Engineering?",
        paragraphs: [
          "Choosing to build custom software is an investment in the long-term sovereignty and flexibility of your business. off-the-shelf software models often hook you with low initial entry costs, only to trap you later in a web of escalating per-user licensing fees, restrictive feature lockouts, and expensive add-on modules. Worse, you are entirely dependent on their product roadmap; if they decide to discontinue a feature your business relies on, you are left stranded.",
          "Custom software flips the script, shifting your technology costs from an endless operational expense to a valuable, proprietary corporate asset.",
        ],
      },
      {
        heading: "The Path to Alignment: How We Work Together",
        paragraphs: [
          "Building complex enterprise software requires deep collaboration, rigorous engineering, and total transparency. We don’t disappear into a room for six months and emerge with a finished product hoping it matches your needs. Our development process is highly iterative, keeping you in control at every phase of the journey.",
        ],
      },
    ],
    whyTitle: "Process Phases",
    whyItems: [
      "Phase 1: Discovery & Mapping",
      "We embed ourselves with your team to deeply analyze your current pain points, shadow your daily workflows, and map out the technical requirements needed to solve your operational challenges.",
      "Phase 2: Architecture & UX Design",
      "We create comprehensive structural blueprints and interactive user experience prototypes, letting you see and feel exactly how the software will function before a single line of production code is written.",
      "Phase 3:Iterative Agile Development",
      "Our engineering team builds the application in structured, transparent sprints. You receive regular, working software updates, allowing us to incorporate your fedback early and often.",
      "Phase 4: Seamless Integration & Deployment",
      "We handle the complex migration of your legacy data, conduct exhaustive security vulnerability testing, and deploy your new platform smoothly with zero disruption to your daily operations.",
    ],
    servicesTitle: "Our Services",
    services: [
      "Custom CMS Development",
      "Document Management Systems (DMS)",
      "ERP & CRM Development",
      "Workflow Automation Platforms",
      "Cloud-Native Application Development",
      "System Integration & API Development",
    ],
    ctaHeading:
      "Ready to stop fighting your tools and start empowering your people? Let’s design a digital ecosystem built exclusively for your operational realities, your team's workflows, and your long-term growth strategy.",
    ctaLabel: "Start a Technical Brief →",
    ctaHref: "/contact",
  },
};

const serviceSeoMetadata: Record<ServiceSlug, { title: string; description: string; ogTitle?: string }> = {
  seo: {
    title: "Expert SEO Services & Organic Growth Agency | Digitales",
    description:
      "Drive sustainable, compounding organic visibility with technical SEO, authority building, and audience-first content. Partner with Digitales today.",
  },
  "social-media-marketing": {
    title: "Social Media Marketing Agency in Pakistan | Digitales",
    description:
      "Social media marketing services from Digitales, a social media marketing agency in Pakistan: strategy, content, community management and paid social.",
  },
  "digital-media-buying": {
    title: "Digital Media Buying Agency – Google & Meta Ads | Digitales",
    description:
      "Digitales is a digital media buying agency for Google Ads, Meta Ads, TikTok and YouTube. ROAS-focused campaigns in Pakistan, UK and USA. Free media audit.",
    ogTitle: "Digital Media Buying Agency in Pakistan | Google Ads & Meta Ads | Digitales",
  },
  "digital-pr-influencer": {
    title: "Digital PR & Influencer Marketing for Brands | Digitales",
    description:
      "Build brand awareness with influencer marketing strategies, creator partnerships, digital PR, and targeted campaigns that connect with your audience.",
  },
  "web-app-development": {
    title: "Custom Web & Mobile App Development | Digitales",
    description:
      "Turn traffic into revenue with high-performance web and app development. Scalable, user-centric digital products built by Digitales.",
  },
  "enterprise-software": {
    title: "Custom ERP, CRM & Enterprise Software | Digitales",
    description:
      "Bespoke CMS, DMS, ERP, and CRM systems built around your business processes. Scale operations securely with enterprise software by Digitales.",
  },
};

export function createServiceMetadata(slug: ServiceSlug): Metadata {
  const seo = serviceSeoMetadata[slug];

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: seo.ogTitle ?? seo.title,
      description: seo.description,
      url: `/services/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle ?? seo.title,
      description: seo.description,
    },
  };
}

type ContentCard = {
  title: string;
  body?: string;
};

function toContentCards(items: string[]): ContentCard[] {
  const cards: ContentCard[] = [];

  for (let index = 0; index < items.length; index += 1) {
    const current = items[index];
    const next = items[index + 1];
    const shouldPair = Boolean(next && current.length < 110 && next.length > 110);

    if (shouldPair) {
      cards.push({ title: current, body: next });
      index += 1;
      continue;
    }

    cards.push({ title: current });
  }

  return cards;
}

function ServiceCard({
  card,
  index,
}: {
  card: ContentCard;
  index: number;
}) {
  return (
    <article className="rounded-card border border-white/[0.08] bg-[#120D1B] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-[#171020]">
      <div className="flex items-start gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 font-display text-sm font-bold text-gold">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-base font-semibold leading-snug text-white">
            {card.title}
          </h3>
          {card.body ? (
            <p className="mt-4 max-w-prose font-body text-sm leading-[1.75] text-slate-300">
              {card.body}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function renderLinkedAnswer(text: string, link?: InlineLink) {
  if (!link) return text;

  const index = text.indexOf(link.phrase);
  if (index === -1) return text;

  const before = text.slice(0, index);
  const after = text.slice(index + link.phrase.length);

  return (
    <>
      {before}
      <Link
        href={link.href}
        className="font-medium text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-white"
      >
        {link.phrase}
      </Link>
      {after}
    </>
  );
}

// Text that may carry inline links. Each link wraps the first match of its phrase.
function renderRich(value: Rich) {
  if (typeof value === "string") return value;
  let parts: React.ReactNode[] = [value.text];
  value.links.forEach((link, linkIndex) => {
    let placed = false;
    parts = parts.flatMap((part, partIndex): React.ReactNode[] => {
      if (placed || typeof part !== "string") return [part];
      const at = part.indexOf(link.phrase);
      if (at === -1) return [part];
      placed = true;
      return [
        part.slice(0, at),
        <Link
          key={`${linkIndex}-${partIndex}`}
          href={link.href}
          className="font-medium text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-white"
        >
          {link.phrase}
        </Link>,
        part.slice(at + link.phrase.length),
      ];
    });
  });
  return <>{parts}</>;
}

function plainText(value: Rich) {
  return typeof value === "string" ? value : value.text;
}

// "Label: rest of the sentence" renders the label in bold.
function renderLabelled(value: Rich) {
  const text = plainText(value);
  const colon = text.indexOf(":");
  if (colon === -1 || colon > 60) return renderRich(value);
  const links = typeof value === "string" ? [] : value.links;
  // A link may sit in the bold label or in the rest of the sentence.
  const label: Rich = { text: text.slice(0, colon), links };
  const rest: Rich = { text: text.slice(colon + 1), links };
  return (
    <>
      <strong className="font-semibold text-white">{renderRich(label)}:</strong>
      {renderRich(rest)}
    </>
  );
}

const SITE_URL = "https://www.digitales.pk";

// Service, BreadcrumbList and FAQPage structured data, built from the same text the
// page shows so the FAQ answers always match word for word.
function buildSchema(slug: ServiceSlug, content: ServiceContent) {
  if (!content.schema) return null;
  const url = `${SITE_URL}/services/${slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: content.schema.name,
      serviceType: content.schema.serviceType,
      description: content.schema.description,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Pakistan", "United Kingdom", "United States"],
      url,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: content.title, item: url },
      ],
    },
  ];
  if (content.faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: content.faqs.items.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(faq.a) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

const H2 = "font-display text-3xl font-bold leading-tight text-white sm:text-4xl";
const BODY = "font-body text-base leading-[1.75] text-slate-300";

function Section({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <section className={index % 2 === 0 ? "bg-night" : "bg-[#0B0711]"}>
      <div className="container-d py-14 sm:py-16">{children}</div>
    </section>
  );
}

function Photo({ image, sizes = "(min-width: 1024px) 560px, 100vw" }: { image: SectionImage; sizes?: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-white/[0.08] bg-[#120D1B]">
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

// Text beside a picture on wide screens; the picture swaps sides when flip is set.
function WithPhoto({ image, flip = false, children }: { image?: SectionImage; flip?: boolean; children: React.ReactNode }) {
  if (!image) return <>{children}</>;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <div className={flip ? "lg:order-2" : ""}>{children}</div>
      <Photo image={image} />
    </div>
  );
}

function Bullets({ items }: { items: Rich[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={plainText(item)} className={`flex items-start gap-3 ${BODY}`}>
          <CheckCircle size={20} weight="fill" className="mt-1 shrink-0 text-gold" />
          <span>{renderLabelled(item)}</span>
        </li>
      ))}
    </ul>
  );
}

function ToolsGrid({ tools }: { tools: ToolLogo[] }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {tools.map((tool) => (
        <div
          key={tool.name}
          className="group flex min-h-32 flex-col items-center justify-center gap-4 rounded-card border border-white/[0.08] bg-[#15101E] px-4 py-6 text-center transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-[#191221]"
        >
          <span className="grid h-11 w-full place-items-center" aria-hidden="true">
            <ToolPlatformLogo name={tool.name} src={tool.icon} accent={tool.accent} />
          </span>
          <span className="font-body text-sm font-semibold leading-snug text-slate-300 transition group-hover:text-white">
            {tool.name}
          </span>
        </div>
      ))}
    </div>
  );
}

// Centered section heading, with an optional small label above and short intro below.
function SectionHeading({ title, label, intro }: { title: string; label?: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {label ? <p className="eyebrow">{label}</p> : null}
      <h2 className={`${label ? "mt-4 " : ""}${H2}`}>{title}</h2>
      {intro ? <p className={`mt-4 ${BODY}`}>{intro}</p> : null}
    </div>
  );
}

// Sections for pages that list an explicit `order` (the rewritten SEO pages).
function OrderedSection({ id, index, content }: { id: string; index: number; content: ServiceContent }) {
  if (id === "intro" && content.intro) {
    return (
      <Section index={index}>
        <SectionHeading title={content.intro.heading} />
        <div className="mt-10">
          <WithPhoto image={content.intro.image}>
            <div className={`space-y-5 ${content.intro.image ? "" : "mx-auto max-w-3xl"}`}>
              {content.intro.paragraphs.map((p) => (
                <p key={plainText(p)} className={BODY}>{renderRich(p)}</p>
              ))}
            </div>
          </WithPhoto>
        </div>
      </Section>
    );
  }

  if (id === "services" && content.serviceItems) {
    return (
      <Section index={index}>
        <SectionHeading title={content.servicesHeading ?? ""} label={content.servicesTitle || undefined} intro={content.servicesIntro} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {content.serviceItems.map((item, i) => (
            <article
              key={item.title}
              className="rounded-card border border-white/[0.08] bg-[#120D1B] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-[#171020]"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 font-display text-sm font-bold text-gold"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-snug text-white">{item.title}</h3>
                  <p className="mt-3 font-body text-sm leading-[1.75] text-slate-300">{renderRich(item.body)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        {content.servicesCta ? (
          <div className="mt-12 text-center">
            <Link href={content.ctaHref} className="btn-ghost-white">
              {content.ctaLabel}
              <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        ) : null}
      </Section>
    );
  }

  if (id.startsWith("feature:") && content.features) {
    const featureIndex = Number(id.split(":")[1]);
    const feature = content.features[featureIndex];
    if (!feature) return null;
    return (
      <Section index={index}>
        <SectionHeading title={feature.heading} />
        <div className="mt-10">
          <WithPhoto image={feature.image} flip={featureIndex % 2 === 1}>
            <div className={feature.image ? "" : "mx-auto max-w-3xl"}>
              <p className={BODY}>{renderRich(feature.intro)}</p>
              <Bullets items={feature.bullets} />
            </div>
          </WithPhoto>
        </div>
      </Section>
    );
  }

  if (id.startsWith("block:") && content.blocks) {
    const block = content.blocks[Number(id.split(":")[1])];
    if (!block) return null;
    // Text with photos: photos on one side, the paragraph and points as cards on the other.
    if (block.photos?.length) {
      const [main, inset] = block.photos;
      return (
        <Section index={index}>
          <SectionHeading title={block.heading} />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative pb-0 lg:pb-14 lg:pr-14">
              <Photo image={main} />
              {inset ? (
                <div className="absolute bottom-0 right-0 hidden w-[46%] rounded-card shadow-[0_30px_70px_rgba(0,0,0,0.6)] ring-4 ring-night lg:block">
                  <Photo image={inset} sizes="260px" />
                </div>
              ) : null}
            </div>
            <div>
              <div className="space-y-5">
                {block.paragraphs.map((p) => (
                  <p key={plainText(p)} className={`${BODY} sm:text-lg`}>{renderRich(p)}</p>
                ))}
              </div>
              {block.bullets ? (
                <ul className="mt-8 grid gap-3">
                  {block.bullets.map((item) => (
                    <li key={plainText(item)} className="flex items-center gap-4 rounded-card border border-white/[0.08] bg-[#120D1B] px-5 py-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                        <CheckCircle size={20} weight="fill" />
                      </span>
                      <span className="font-display text-sm font-semibold text-white sm:text-base">{renderRich(item)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Section>
      );
    }
    return (
      <Section index={index}>
        <SectionHeading title={block.heading} />
        {block.paragraphs.length || block.bullets ? (
          <div className="mx-auto mt-8 max-w-3xl">
            {block.paragraphs.length ? (
              <div className="space-y-5">
                {block.paragraphs.map((p) => (
                  <p key={plainText(p)} className={BODY}>{renderRich(p)}</p>
                ))}
              </div>
            ) : null}
            {block.bullets ? <Bullets items={block.bullets} /> : null}
          </div>
        ) : null}
        {block.items ? (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {block.items.map((item) => (
              <article key={item.title} className="rounded-card border border-white/[0.08] bg-[#120D1B] p-6">
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 font-body text-sm leading-[1.75] text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        ) : null}
      </Section>
    );
  }

  if (id === "platforms" && content.platforms) {
    return (
      <Section index={index}>
        <SectionHeading title={content.platforms.heading} />
        <div className="mt-10 overflow-hidden rounded-card border border-white/[0.08]">
          <table className="w-full text-left">
            <thead className="bg-[#120D1B] font-body text-xs font-semibold uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-4 sm:px-6">Platform</th>
                <th scope="col" className="px-4 py-4 sm:px-6">What we do</th>
              </tr>
            </thead>
            <tbody>
              {content.platforms.rows.map((row) => (
                <tr key={row.name} className="border-t border-white/[0.07] align-top">
                  <th scope="row" className="px-4 py-4 sm:px-6">
                    <span className="flex items-center gap-3 font-display text-sm font-semibold text-white">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white p-1.5">
                        <img src={row.icon} alt={`${row.name} marketing`} width="24" height="24" className="h-6 w-6 object-contain" />
                      </span>
                      {row.name}
                    </span>
                  </th>
                  <td className={`px-4 py-4 text-sm sm:px-6 ${BODY}`}>{renderRich(row.text)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    );
  }

  if (id === "process" && content.process) {
    return (
      <Section index={index}>
        <SectionHeading title={content.process.heading} />
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {content.process.steps.map((step, i) => (
            <li key={plainText(step)} className="rounded-card border border-white/[0.08] bg-[#120D1B] p-6">
              <span aria-hidden className="font-display text-2xl font-extrabold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 font-body text-sm leading-[1.75] text-slate-300">{renderLabelled(step)}</p>
            </li>
          ))}
        </ol>
      </Section>
    );
  }

  if (id === "results" && content.results) {
    const { featured, cases } = content.results;
    return (
      <Section index={index}>
        <SectionHeading title={content.results.heading} />

        {featured ? (
          <article className="mt-10 grid overflow-hidden rounded-card border border-gold/30 bg-[#120D1B] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="relative min-h-[240px]">
              <Image src={featured.image.src} alt={featured.image.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div className="p-7 sm:p-10">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-gold">{featured.label}</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">{featured.title}</h3>
              <p className={`mt-3 ${BODY}`}>{featured.body}</p>
              <dl className="mt-7 grid grid-cols-3 gap-3">
                {featured.stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/[0.08] bg-night p-3 sm:p-4">
                    <dt className="font-display text-2xl font-extrabold text-gold sm:text-3xl">{stat.value}</dt>
                    <dd className="mt-1 font-body text-xs leading-snug text-muted">{stat.label}</dd>
                  </div>
                ))}
              </dl>
              <Link href={featured.href} className="mt-7 inline-flex items-center gap-2 font-body text-sm font-semibold text-gold transition hover:text-white">
                Read the full case study <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </article>
        ) : null}

        {cases?.length ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {cases.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group grid overflow-hidden rounded-card border border-white/[0.08] bg-[#120D1B] transition duration-300 hover:-translate-y-1 hover:border-gold/40 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <span className="relative block min-h-[180px]">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 260px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </span>
                <span className="block p-6">
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-gold">{item.category}</span>
                  <span className="mt-2 block font-display text-lg font-bold text-white">{item.client}</span>
                  <span className="block font-body text-sm text-muted">{item.title}</span>
                  <span className="mt-4 block font-display text-xl font-extrabold text-gold">{item.result}</span>
                  <span className="block font-body text-xs text-muted">{item.resultLabel}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {content.results.buttons.map((button) => (
            <Link key={button.href} href={button.href} className="btn-ghost-white">
              {button.label}
              <ArrowRight size={16} weight="bold" />
            </Link>
          ))}
        </div>
      </Section>
    );
  }

  if (id === "industries" && content.industries) {
    return (
      <Section index={index}>
        <SectionHeading title={content.industries.heading} />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {content.industries.items.map((item) => (
            <li key={item} className="rounded-full border border-white/12 bg-[#120D1B] px-5 py-2.5 font-body text-sm text-slate-200">
              {item}
            </li>
          ))}
        </ul>
      </Section>
    );
  }

  if (id === "tools" && content.tools?.length) {
    return (
      <Section index={index}>
        <SectionHeading title={content.toolsHeading ?? ""} label={content.toolsTitle} />
        <ToolsGrid tools={content.tools} />
      </Section>
    );
  }

  if (id === "faq" && content.faqs) {
    return (
      <Section index={index}>
        <SectionHeading title={content.faqs.heading} />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {content.faqs.items.map((faq, i) => (
            // Native <details>: every answer is in the HTML on load, no script needed.
            <details key={faq.q} open={i === 0} className="group rounded-card border border-white/[0.08] bg-[#120D1B] px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-base font-semibold text-white">{faq.q}</h3>
                <span aria-hidden className="text-xl leading-none text-gold transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 font-body text-sm leading-[1.75] text-slate-300">{renderRich(faq.a)}</p>
            </details>
          ))}
        </div>
      </Section>
    );
  }

  return null;
}

// Closing section for the rewritten SEO pages: everything centered.
function CenteredCta({ content }: { content: ServiceContent }) {
  return (
    <section className="bg-night">
      <div className="container-d py-14 sm:py-16">
        <div className="mx-auto max-w-4xl rounded-card border border-gold/25 bg-[#120D1B] px-6 py-12 text-center sm:px-10 lg:py-16">
          <h2 className={H2}>{content.ctaHeading}</h2>
          {content.ctaParagraphs?.length ? (
            <div className="mx-auto mt-6 max-w-2xl space-y-5">
              {content.ctaParagraphs.map((paragraph) => (
                <p key={plainText(paragraph)} className={BODY}>{renderRich(paragraph)}</p>
              ))}
            </div>
          ) : null}
          <Link href={content.ctaHref} className="btn-gold mt-8">
            {content.ctaLabel}
            <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceTemplate({ slug }: { slug: ServiceSlug }) {
  const content = serviceContent[slug];
  const serviceCards = toContentCards(content.services);
  const whyCards = content.whyItems ? toContentCards(content.whyItems) : [];
  const schema = buildSchema(slug, content);
  const ordered = content.order;

  return (
    <main className="bg-night">
      {schema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ) : null}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,180,40,0.16),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(87,31,114,0.28),transparent_28%),linear-gradient(180deg,rgba(7,4,12,0.2),rgba(7,4,12,1))]"
        />
        <CircuitBackground className="opacity-[0.1]" />
        <div className="container-d relative grid gap-12 pb-20 pt-36 lg:grid-cols-[minmax(0,1fr)_340px] lg:pb-28">
          <div className="max-w-4xl">
            <p className="eyebrow">{content.eyebrow ?? content.title}</p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
              {content.headline}
            </h1>
            <div className="mt-8 max-w-3xl space-y-6">
              {content.answerParagraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraph} className="font-body text-base leading-[1.75] text-slate-300 sm:text-lg">
                  {renderLinkedAnswer(
                    paragraph,
                    paragraphIndex === (content.answerLink?.paragraphIndex ?? 0)
                      ? content.answerLink
                      : undefined,
                  )}
                </p>
              ))}
            </div>
            {content.heroButtons?.length ? (
              <div className="mt-9 flex flex-wrap gap-4">
                {content.heroButtons.map((button, i) => (
                  <Link key={button.href} href={button.href} className={i === 0 ? "btn-gold" : "btn-ghost-white"}>
                    {button.label}
                    <ArrowRight size={16} weight="bold" />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-gold/25 bg-[#120D1B]/90 p-6 shadow-card-hover backdrop-blur">
              <Sparkle size={22} weight="fill" className="text-gold" />
              <p className="mt-4 font-display text-xl font-bold leading-tight text-white">
                Ready to move from interest to action?
              </p>
              <p className="mt-3 font-body text-sm leading-[1.7] text-slate-300">
                Start with a focused conversation about the outcome you need, the market you serve, and the fastest path to measurable progress.
              </p>
              <Link href={content.ctaHref} className="btn-gold mt-6 w-full justify-center">
                {content.ctaLabel}
                <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {ordered ? (
        ordered.map((id, index) => <OrderedSection key={id} id={id} index={index} content={content} />)
      ) : (
        <>
          {content.quote ? (
            <section className="border-y border-white/[0.06] bg-[#100B18]">
              <div className="container-d py-14 sm:py-20">
                <blockquote className="max-w-4xl font-display text-2xl font-semibold leading-[1.35] text-white sm:text-3xl">
                  {content.quote}
                </blockquote>
              </div>
            </section>
          ) : null}

          {whyCards.length ? (
            <section className="bg-night" aria-labelledby="service-why">
              <div className="container-d py-20 sm:py-28">
                <div className="max-w-3xl">
                  <p className="eyebrow">{content.whyTitle}</p>
                  <h2 id="service-why" className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Why this matters
                  </h2>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2">
                  {whyCards.map((card, index) => (
                    <ServiceCard key={`${card.title}-${index}`} card={card} index={index} />
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          <section className="bg-[#0B0711]" aria-labelledby="service-offer">
            <div className="container-d py-20 sm:py-28">
              <div className="max-w-3xl">
                <p className="eyebrow">{content.servicesTitle}</p>
                <h2 id="service-offer" className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Clear capability, structured for outcomes.
                </h2>
              </div>
              <div className="mt-10 grid gap-5 lg:grid-cols-2">
                {serviceCards.map((card, index) => (
                  <ServiceCard key={`${card.title}-${index}`} card={card} index={index} />
                ))}
              </div>
              <div className="mt-12">
                <Link href={content.ctaHref} className="btn-ghost-white">
                  {content.ctaLabel}
                  <ArrowRight size={16} weight="bold" />
                </Link>
              </div>
            </div>
          </section>

          {content.blocks?.map((block) => (
            <section key={block.heading} className="bg-night">
              <div className="container-d py-20 sm:py-28">
                <article className="max-w-4xl">
                  <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {block.heading}
                  </h2>
                  <div className="mt-8 space-y-6">
                    {block.paragraphs.map((paragraph) => (
                      <p key={plainText(paragraph)} className="max-w-3xl font-body text-base leading-[1.75] text-slate-300">
                        {renderRich(paragraph)}
                      </p>
                    ))}
                  </div>
                  <div className="mt-10">
                    <Link href={content.ctaHref} className="inline-flex items-center gap-2 font-body text-sm font-semibold text-gold transition hover:text-white">
                      {content.ctaLabel}
                      <ArrowRight size={16} weight="bold" />
                    </Link>
                  </div>
                </article>
              </div>
            </section>
          ))}

          {content.tools?.length ? (
            <section className="bg-[#0B0711]" aria-labelledby="service-tools">
              <div className="container-d py-20 sm:py-24">
                <div className="max-w-3xl">
                  <p className="eyebrow">{content.toolsTitle}</p>
                  <h2 id="service-tools" className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    Proven technology behind every outcome.
                  </h2>
                  <p className="mt-4 max-w-2xl font-body text-base leading-[1.75] text-slate-400">
                    A focused toolkit selected for the strategy, execution, and measurement this service demands.
                  </p>
                </div>
                <ToolsGrid tools={content.tools} />
              </div>
            </section>
          ) : null}
        </>
      )}

      {ordered ? (
        <CenteredCta content={content} />
      ) : (
        <section className="bg-night">
          <div className="container-d py-20 sm:py-28">
            <div className="rounded-card border border-gold/25 bg-[#120D1B] px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
              <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                <div>
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <CheckCircle size={22} weight="fill" />
                  </div>
                  <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                {content.ctaHeading}
                  </h2>
                  {content.ctaParagraphs?.length ? (
                    <div className="mt-6 max-w-3xl space-y-5">
                      {content.ctaParagraphs.map((paragraph) => (
                        <p key={plainText(paragraph)} className="font-body text-base leading-[1.75] text-slate-300">
                          {renderRich(paragraph)}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="lg:justify-self-end">
                  <Link href={content.ctaHref} className="btn-gold w-full justify-center sm:w-auto">
                    {content.ctaLabel}
                    <ArrowRight size={16} weight="bold" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
