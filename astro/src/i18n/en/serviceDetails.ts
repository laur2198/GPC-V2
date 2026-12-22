// EN: the five service pages (Google Ads, social media, web development, strategy & audit, content production).
// Same shape as ro/serviceDetails.ts; first person singular. {audit} is filled from content.plans.audit.
// Strings may hold <strong> and <a>: rendered with set:html.
import type { ServiceDetails } from '../ro/serviceDetails';

export const serviceDetails: ServiceDetails = {
  googleAds: {
    eyebrow: 'Section · Google Ads',
    h1: 'Google Ads. Intent over interest.',
    subHeadline: 'Search + Performance Max + YouTube. I capture demand that already exists; I don’t build it from scratch. It works best when people are actively searching for your product.',
    meta: {
      title: 'Brasov Google Ads: Search & Performance Max | Ribalta',
      description: 'Intent-based Google Ads: Search first, aggressive negative keywords, landing pages that match the ad, enhanced conversion tracking.',
    },
    forWho: {
      heading: 'Who it works for',
      goodTitle: 'Google Ads is a good fit if:',
      good: [
        '<strong>People actively search for your product</strong> — they know what they want and search with intent (e.g. “air conditioning installation Brașov”, “urgent divorce lawyer”, “natural stone kitchen worktop”)',
        '<strong>You have a healthy margin per sale</strong> — Google CPCs are higher than Meta’s and need strong ROAS',
        '<strong>Your site is ready to convert</strong> — a fast landing page, a clear CTA, visible trust signals',
        '<strong>You want predictable volume</strong> — Search Ads scale predictably, with fewer surprises than Meta',
      ],
      badTitle: 'It is NOT a good fit if:',
      bad: [
        'There is no search demand for your product (a new category, aspirational lifestyle)',
        'Your media budget is very small — Search has an average CPC of 1-5 EUR in Romania and needs money for meaningful testing',
        'Your site doesn’t convert (Google Ads exposes UX and conversion problems more brutally than Meta)',
      ],
    },
    approach: {
      eyebrow: 'Approach',
      heading: 'My Google Ads strategy',
      points: [
        {
          title: 'Search first, automation second',
          body: 'Good accounts start with manual Search campaigns (Manual CPC or target CPA), not with Performance Max. I build a data baseline before I hand control to the AI.',
        },
        {
          title: 'Aggressive negative keywords',
          body: '30% of the monthly work is cleaning out irrelevant searches. Budget burned on “tangential searches” is the #1 loss in Google campaigns.',
        },
        {
          title: 'Landing page alignment',
          body: 'Every ad group gets its own landing page. The ad’s message = the landing page’s message. Higher Quality Score = lower CPC.',
        },
        {
          title: 'Performance Max: strategic, not impulsive',
          body: 'I use PMax only once I have a clear Search baseline. I build asset groups on semantic themes, not a bulk dump.',
        },
        {
          title: 'Enhanced conversion tracking',
          body: 'Enhanced Conversions, server-side tracking, offline conversion import for B2B with a long sales cycle.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverables',
      heading: 'What you actually get',
      items: [
        {
          num: '01',
          title: 'In-depth keyword research',
          bullets: [
            'Tool stack: Google Keyword Planner + Ahrefs + Semrush + AnswerThePublic',
            'Clusters by intent (informational vs commercial vs transactional)',
            'Long-tail keywords with a sustainable CPC',
          ],
        },
        {
          num: '02',
          title: 'A clean account structure',
          bullets: [
            'Campaigns separated by goal (Search Brand / Search Generic / PMax / Display Retargeting)',
            'Thematic ad group structure, NOT keyword stuffing',
          ],
        },
        {
          num: '03',
          title: 'Tested ad copy',
          bullets: [
            'Responsive Search Ads with 15 headlines + 4 descriptions per ad group',
            'Systematic testing, data-based decisions after 14 days',
            'Ad message ↔ landing page alignment',
          ],
        },
        {
          num: '04',
          title: 'Complete tracking setup',
          bullets: [
            'GA4 + Google Ads conversion tracking',
            'Enhanced Conversions with first-party data',
            'Offline import if you have a CRM (Hubspot, Salesforce, Pipedrive)',
          ],
        },
        {
          num: '05',
          title: 'Negative keyword management',
          bullets: [
            'An initial list based on research',
            'Weekly Search Terms Report audit',
            'A negative list shared across campaigns',
          ],
        },
        {
          num: '06',
          title: 'Strategic Performance Max',
          bullets: [
            'Asset groups on semantic themes (not bulk)',
            'Audience signals to bootstrap',
            'Clear brand exclusions',
          ],
        },
        {
          num: '07',
          title: 'A monthly report with analysis',
          bullets: [
            'Performance by ad group, not just by campaign',
            'Quality Score trends',
            'Concrete recommendations for next month',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPIs',
      heading: 'How I measure success',
      primaryTitle: 'Primary',
      primary: [
        '<strong>CPA</strong> — compared with the target LTV',
        '<strong>ROAS</strong> on e-commerce campaigns',
        '<strong>Qualified conversion volume</strong> (NOT clicks)',
        'Profit margin after ad spend',
      ],
      secondaryTitle: 'Secondary',
      secondary: [
        'Quality Score (target 7+ on primary keywords)',
        'Impression Share (search lost — budget vs rank)',
        'CTR per ad group',
        'Conversion rate per landing page',
      ],
      avoidTitle: 'What I don’t chase as an end goal',
      avoid: [
        'Click volume without conversion context',
        'Absolute position (position 1 ≠ profitable)',
        '“Brand awareness” through Search (that’s what Display is for)',
      ],
    },
  },
  socialMedia: {
    eyebrow: 'Section · Social media',
    h1: 'Social media. An organic presence that sells.',
    subHeadline: 'Ads alone don’t sell. Together we build the organic foundation that multiplies the ROI of every ad that follows. Content calendar, production, community management.',
    meta: {
      title: 'Brasov social media: strategy, content | Ribalta Studio',
      description: 'An organic presence that sells: content pillars, a 14-day production cycle, community management. The base that multiplies the ROI of your ads.',
    },
    forWho: {
      heading: 'Who it works for',
      goodTitle: 'Social media management is a good fit if:',
      good: [
        '<strong>You want to build a lasting presence</strong>, not just on-off ads',
        '<strong>You understand results come in 3-6 months</strong>, not overnight',
        '<strong>You can sustain content production</strong> — either I produce it or you have people in-house',
        '<strong>Your brand has a personality</strong> worth amplifying (not generic)',
      ],
      badTitle: 'It is NOT a good fit if:',
      bad: [
        'You just want to “post 3 times a week to be present” — that’s wasted money, not strategy',
        'You expect ROI you can attribute to each post (organic social is long-tail)',
        'You refuse to appear on camera or to show your team (authenticity is a critical factor)',
      ],
    },
    approach: {
      eyebrow: 'Approach',
      heading: 'Why authenticity beats glossy production',
      intro: 'In 2026, the Meta and TikTok algorithms penalise content that looks like advertising. The content that performs is real (real people, not stock models), imperfect (vertical iPhone footage, not a cinematic 4K camera), conversational (it speaks directly to the audience) and story-driven (benefits through context, not feature lists).',
      points: [
        {
          title: 'Audit of your existing content',
          body: 'I look at what has performed for you over time, what hasn’t, and what I can replicate at scale.',
        },
        {
          title: 'Defining content pillars',
          body: '3-4 themes that cover authority + community + conversion.',
        },
        {
          title: '14-day production cycle',
          body: 'A two-week calendar, batch production, consistent planning.',
        },
        {
          title: 'Performance feedback loop',
          body: 'Every 30 days I review what works and adjust pillars, format and frequency.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverables',
      heading: 'What you actually get',
      items: [
        {
          num: '01',
          title: 'An initial strategy document',
          bullets: [
            'Audience persona definition',
            'Content pillars (3-4 themes)',
            'Tone of voice guidelines',
            'Competitor benchmark',
          ],
        },
        {
          num: '02',
          title: '30-day content calendar',
          bullets: [
            'By platform (Instagram, Facebook, TikTok, LinkedIn if relevant)',
            'Authority / community / conversion mix',
            'Hook + caption + visual brief',
          ],
        },
        {
          num: '03',
          title: 'Content production',
          bullets: [
            'Reels production (2-3/week)',
            'Editorial carousels (1-2/week)',
            'Reusable Story templates',
            'UGC sourcing if relevant',
          ],
        },
        {
          num: '04',
          title: 'Posting + community management',
          bullets: [
            'Posting in the best slots (data-driven)',
            'Replies to comments within 12h at most',
            'DM management for warm leads',
            'Crisis management if it comes up',
          ],
        },
        {
          num: '05',
          title: 'Hashtag strategy + Reels optimisation',
          bullets: [
            'Rotating hashtag stacks',
            'Trending sounds research',
            'Reels hook optimisation (3-second rule)',
          ],
        },
        {
          num: '06',
          title: 'Monthly report',
          bullets: [
            'Net followers + engagement rate',
            'Top-performing posts, with analysis',
            'The story of the month + recommendations',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPIs',
      heading: 'How I measure success',
      primaryTitle: 'Primary',
      primary: [
        '<strong>Engagement rate</strong> (lift against the industry)',
        'Profile visits + website clicks',
        'Saves + shares (real intent)',
        'Attributable conversions (via UTM + last-click)',
      ],
      secondaryTitle: 'Secondary',
      secondary: [
        'Net follower growth',
        'Reach + impressions',
        'Top-performing content patterns',
      ],
      avoidTitle: 'What I don’t chase as an end goal',
      avoid: [
        'Vanity follower count',
        'Total likes (a low-intent signal)',
        'Posting frequency just “to be present”',
      ],
    },
  },
  webDev: {
    eyebrow: 'Section · Websites',
    h1: 'Web development. Sites that sell.',
    subHeadline: 'Astro, WordPress and custom plugins. I build fast sites designed for conversion. From a landing page to custom e-commerce — with a structure that lasts.',
    meta: {
      title: 'Brasov web design: fast Astro & WordPress sites | Ribalta',
      description: 'Fast sites built to convert: Astro for performance, WordPress for content, custom plugins. Core Web Vitals 95+, ready for SEO and AEO.',
    },
    forWho: {
      heading: 'Who it works for',
      goodTitle: 'I take on web development if:',
      good: [
        '<strong>You want a site that brings in business</strong>, not a decorative portfolio',
        '<strong>You understand that performance matters</strong> — Core Web Vitals directly affect SEO and conversion',
        '<strong>You want real ownership</strong> — the domain in your name, professional hosting, documented code',
        '<strong>You have a clear business context</strong> — you know what you sell, who you sell to, what the visitor should do',
      ],
      badTitle: 'I don’t take it on if:',
      bad: [
        'You want “a pretty site as cheap as possible” with no business criteria',
        'You refuse to invest in professional hosting (under 25 EUR/month = compromised performance)',
        'You expect it ready in a week with an undefined scope',
      ],
    },
    approach: {
      eyebrow: 'Approach',
      heading: 'Why I choose the stacks I use',
      intro: 'I don’t use a single framework “because that’s what I know”. I choose the stack for your specific need:',
      points: [
        {
          title: 'Astro 5 — static, multilingual, AI-optimised sites',
          body: 'Maximum performance (zero JS by default), Core Web Vitals 95+ out of the box, SEO and AEO/GEO ready (native schema markup), multilingual without external plugins, cheap hosting (Cloudflare, Netlify, Vercel). <strong>Used for</strong>: marketing sites, landing pages, professional blogs.',
        },
        {
          title: 'WordPress — frequent content management',
          body: 'Complex e-commerce through WooCommerce, multi-author blogs with an editorial workflow, extensive forms and CRM integrations, custom plugins I develop myself. <strong>Used for</strong>: e-commerce, sites updated daily, complex business integrations.',
        },
        {
          title: 'Custom WordPress plugins — unique features',
          body: 'Built from scratch, not adapted off the shelf. Documented and maintained code, its own admin panel for non-technical control. <strong>A real example</strong>: the price calculator for a natural-stone company in Brașov (stone pieces configured right on the site, automatic quotes, technical documentation for production).',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverables',
      heading: 'What you actually get',
      items: [
        {
          num: '01',
          title: 'Discovery + Strategy',
          bullets: [
            'Functional wireframes (NOT prefab templates)',
            'User flow mapping (who comes, what they do, where they convert)',
            'Content audit (what you have, what needs creating)',
          ],
        },
        {
          num: '02',
          title: 'Custom design system',
          bullets: [
            'A colour palette adapted to the brand',
            'Typography rules (max 2 font families)',
            'Reusable component library',
            'Mobile-first responsive',
          ],
        },
        {
          num: '03',
          title: 'Development',
          bullets: [
            'Code written from scratch (NOT theme templates)',
            'Component-based architecture',
            'Performance budget: Lighthouse 95+ on every page',
            'WCAG 2.1 AA accessibility compliant',
          ],
        },
        {
          num: '04',
          title: 'SEO + AEO/GEO setup',
          bullets: [
            'Complete schema markup (Organization, LocalBusiness, FAQPage, etc.)',
            'Optimised Open Graph + Twitter Cards',
            'XML sitemap + robots.txt configured',
            'llms.txt for AI search engines',
            'hreflang if the site is multilingual',
          ],
        },
        {
          num: '05',
          title: 'Integrations',
          bullets: [
            'Forms connected to CRM / email marketing (Mailerlite, ActiveCampaign, Hubspot)',
            'Analytics (GA4 + Microsoft Clarity for heatmaps)',
            'Tracking pixels (Meta, Google, TikTok)',
            'Payment processors if relevant (Stripe, Netopia, EuPlatesc)',
          ],
        },
        {
          num: '06',
          title: 'Hand-off + Training',
          bullets: [
            'Complete technical documentation',
            'Video training for the admin panel (if WordPress)',
            'Recommended hosting setup (I guide you through signing up)',
            '30 days of post-launch support included',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPIs',
      heading: 'How I measure success',
      primaryTitle: 'Primary',
      primary: [
        '<strong>Conversion rate</strong> (form sent / sale / call booked)',
        'Bounce rate (under 50% on landing pages, under 60% on blogs)',
        'Core Web Vitals scores (LCP, FID, CLS in “Good”)',
        'Time to interactive (under 3 s)',
      ],
      secondaryTitle: 'Secondary',
      secondary: [
        'Organic search traffic growth',
        'Pages per session',
        'GA4 goal completions',
      ],
      avoidTitle: 'What I don’t chase as an end goal',
      avoid: [
        '“How pretty it looks” (subjective, irrelevant to the business)',
        'Total page views without conversion context',
        'Vanity awards (Awwwards, etc.)',
      ],
    },
  },
  strategyAudit: {
    eyebrow: 'Section · Strategy & audit',
    h1: 'Strategy & Audit. Before execution.',
    subHeadline: 'Discovery + ecosystem audit + a tailored plan. The difference between an “agency that pushes buttons” and an “agency that gets results” starts here.',
    meta: {
      title: 'Brasov marketing strategy & audit | Ribalta Studio',
      description: 'A marketing audit on 5 axes (site, ads, organic, competition, tracking), ICE-ranked recommendations, a 3-6-12 month roadmap. Free discovery call.',
    },
    forWho: {
      heading: 'Who it works for',
      goodTitle: 'Strategy & Audit is a good fit if:',
      good: [
        '<strong>You want to make decisions based on data</strong>, not on gut feeling or sales pressure',
        '<strong>You’re tired of generic proposals</strong> from other agencies (same template, only the logo changed)',
        '<strong>You have a budget you want to invest wisely</strong> — not spread across channels that don’t work',
        '<strong>You run a serious business</strong> that deserves professional analysis, not guesswork',
      ],
      badTitle: 'It is NOT a good fit if:',
      bad: [
        'You only want validation for a decision already made (“tell me I’m right”)',
        'You refuse to hear tough feedback (“but the competition does X, why shouldn’t I”)',
        'You expect a “strategy” in 30 minutes (serious analysis takes 1-2 weeks)',
      ],
    },
    approach: {
      eyebrow: 'Approach',
      heading: 'What I do differently from other agencies',
      intro: 'The generic audits you get are mostly template content + Lighthouse screenshots. That is NOT what I do.',
      points: [
        {
          title: 'An in-depth discovery call',
          body: '60-90 min, not 30 — questions that take assumptions apart instead of confirming what you want to hear.',
        },
        {
          title: 'An audit on 5 parallel axes',
          body: 'Site, Ads, Organic, Competition, Tracking. Each with a clear methodology.',
        },
        {
          title: 'Strategic synthesis',
          body: 'Not a generic list of “issues to fix”, but priorities set with the ICE framework (Impact × Confidence × Ease).',
        },
        {
          title: 'A tailored roadmap',
          body: 'A 3-6-12 month plan with concrete milestones, not “we’ll do digital marketing”.',
        },
        {
          title: 'Documented decision criteria',
          body: 'What has to be true for us to keep going in direction X, and which signals make us pivot.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverables',
      heading: 'What you actually get',
      items: [
        {
          num: '01',
          title: 'Discovery document',
          bullets: [
            'A summary of our conversation: what you want, what you have, what’s holding you back',
            'Initial hypotheses (testable, not empty words)',
            'Constraints (budget, timeline, resources)',
          ],
        },
        {
          num: '02',
          title: 'A complete ecosystem audit (10-20 pages)',
          bullets: [
            '<strong>Site</strong>: performance, on-page + technical SEO, UX/CRO, accessibility, AEO/GEO readiness',
            '<strong>Ads</strong>: Meta + Google account structure, audience strategy, creative inventory, tracking quality, budget allocation',
            '<strong>Organic</strong>: social media, engagement vs benchmarks, content consistency, Google My Business + reviews',
            '<strong>Competition</strong>: 3-5 competitors, ad spend visibility (Meta Ad Library), organic positioning, gaps',
            '<strong>Tracking</strong>: GA4 verification, pixel data quality, Conversions API status, GDPR compliance',
          ],
        },
        {
          num: '03',
          title: 'Prioritised recommendations (ICE framework)',
          bullets: [
            'Quick wins (high impact, low effort) — 5-10 actions',
            'Strategic moves (high impact, moderate effort) — 3-5 initiatives',
            'Long-term plays (high impact, high effort) — 1-2 directives',
          ],
        },
        {
          num: '04',
          title: '3-6-12 month roadmap',
          bullets: [
            'Concrete milestones with KPIs',
            'Recommended budget per channel',
            'Risk factors + mitigation strategies',
            'Clear decision points (when we evaluate, when we pivot)',
          ],
        },
        {
          num: '05',
          title: 'Live strategy session (90 min)',
          bullets: [
            'A walk-through of the document',
            'Your questions, reasoned answers',
            'Adjustments based on your priorities',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPIs',
      heading: 'How I measure success',
      intro: 'An audit or a strategy doesn’t produce revenue directly — it produces informed decisions. Here is how I measure success:',
      primaryTitle: 'Audit quality criteria',
      primary: [
        'You identify at least 3 opportunities you didn’t see before',
        'You understand why channel X works or doesn’t (not just THAT it does or doesn’t)',
        'You have a clear 6-month roadmap with decision points',
      ],
      secondaryTitle: 'Long-term ROI',
      secondary: [
        'Informed financial decisions (where you invest, where you cut)',
        'Avoiding expensive mistakes (poorly planned campaigns, a site rebuilt 3 times)',
        'Faster execution',
      ],
      avoidTitle: 'What it is NOT',
      avoid: [
        'Validation for a decision already made',
        'A generic template with a different logo',
        'A “strategy” delivered in 30 minutes',
      ],
    },
    format: {
      eyebrow: 'Format',
      heading: 'How we work together',
      paragraphs: [
        '<strong>A 30-minute discovery call — free.</strong> I listen first, then I assess whether we’re a good fit.',
        '<strong>Standalone audit</strong> — a one-off project. A complete document, concrete deliverables, no obligation to continue.',
        '<strong>Full audit — {audit}, delivered in 48h.</strong> Fully deducted from the first invoice if we work together.',
        'Starting prices are on the <a href="/en/preturi/" class="link-underline">Prices</a> page. We set the final price after the discovery call, because it depends on scope: a simple Meta Ads audit ≠ a full 5-axis ecosystem audit; a 60-min discovery ≠ a 2-day strategy workshop. I’ll tell you honestly what it costs in your specific case.',
      ],
    },
  },
  contentProduction: {
    eyebrow: 'Section · Content production',
    h1: 'Content production. Content that performs.',
    subHeadline: 'Reels, UGC, carousels, product photography. I produce authentic content that works on today’s algorithms — not glossy videos nobody watches.',
    meta: {
      title: 'Brasov content production: Reels, UGC, photo | Ribalta',
      description: 'Authentic content that performs on today’s algorithms: Reels, TikToks, carousels, UGC sourcing, product photography. Made in-house, no stock.',
    },
    forWho: {
      heading: 'Who it works for',
      goodTitle: 'Content production is a good fit if:',
      good: [
        '<strong>You want content with personality</strong>, not generic stock',
        '<strong>You’re willing to appear on camera</strong> (or someone on your team is) — authenticity beats production',
        '<strong>You understand it’s an iterative process</strong> — your first Reels won’t get 1M views',
        '<strong>Your product or service has a storyline</strong> worth telling',
      ],
      badTitle: 'It is NOT a good fit if:',
      bad: [
        'You want to stay 100% anonymous (faceless brands have a lower chance of winning on TikTok and Reels)',
        'You expect “guaranteed viral content” — those promises are always false',
        'You refuse to show your real product (UGC only works with the real product)',
      ],
    },
    approach: {
      eyebrow: 'Approach',
      heading: 'Why classic agency content doesn’t work in 2026',
      intro: 'The Meta and TikTok algorithms detect “advertising content” through: cinematic camera angles, generic stock music, heavy colour grading, voice-over without personality, heavy branding, production value that is obviously “agency-made”. The content that wins is vertical iPhone footage, a hook in the first 3 seconds, story-driven, person-led, with platform-native trending music and a casual voice-over.',
      points: [
        {
          body: 'That doesn’t mean “sloppy” — it means “polished in the right direction”. I produce with intent and optimise for the platform, not for a showreel.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverables',
      heading: 'What I actually produce',
      items: [
        {
          num: '01',
          title: 'Reels (Instagram + Facebook)',
          bullets: [
            '8-15 seconds, optimal for engagement',
            'A hook in the first 3 seconds',
            'Burned-in captions (optimised for sound off)',
            'Vertical 9:16, platform-native trending music',
            'Production: 4-8 Reels/month as standard',
          ],
        },
        {
          num: '02',
          title: 'TikToks',
          bullets: [
            'Native TikTok format (NOT a straight repost from Reels)',
            'Weekly trends research',
            'Sounds research for the hook',
            'Duet/stitch opportunities',
            'Production: 6-12 TikToks/month as standard',
          ],
        },
        {
          num: '03',
          title: 'Editorial carousels',
          bullets: [
            '5-10 slides on a specific topic',
            'A strong hook on the first slide',
            'Save-worthy content (educational, tips, frameworks)',
            'Subtle branding, not overwhelming',
            'Production: 4-6 carousels/month',
          ],
        },
        {
          num: '04',
          title: 'UGC sourcing & coaching',
          bullets: [
            'Recruiting creators relevant to your niche',
            'Detailed briefs, NOT “do whatever you like”',
            'Coaching on the hook + storyline',
            'Iterative review + feedback',
            'Production: 2-4 UGC/month depending on budget',
          ],
        },
        {
          num: '05',
          title: 'Product photography (if needed)',
          bullets: [
            'In-studio if you have a physical product',
            'Lifestyle photography for a lookbook',
            'Detail shots for e-commerce',
            'Mockups for landing pages',
          ],
        },
        {
          num: '06',
          title: 'Strategy & coaching',
          bullets: [
            'Defining content pillars',
            'Documented hook frameworks',
            'Voice & tone guide for consistency',
            'Coaching for you or your team',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPIs',
      heading: 'How I measure success',
      primaryTitle: 'Primary',
      primary: [
        'Reach + impressions per post (vs the account’s baseline)',
        '<strong>Engagement rate</strong> (lift against the benchmark)',
        'Saves + shares (a real intent signal)',
        'Profile visits + website clicks (attributable)',
      ],
      secondaryTitle: 'Secondary',
      secondary: [
        'Net organic followers',
        'Reels plays + completion rate',
        'Comment quality (a depth signal)',
      ],
      avoidTitle: 'What I don’t chase as an end goal',
      avoid: [
        'A single “viral” video (ephemeral, unrepeatable)',
        'Total likes (a low-intent signal)',
        'Production polish for its own sake (“it works” > “it looks cinematic”)',
      ],
    },
  },
};
