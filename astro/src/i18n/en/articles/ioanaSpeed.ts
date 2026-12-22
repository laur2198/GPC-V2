// EN: article body — how the mobile speed of ioana-balan.ro went from 7.9 s to 3.2 s (PageSpeed Insights, mobile).
import type { ArticleContent } from '../../richBlocks';

export const ioanaSpeed: ArticleContent = {
  intro: [
    {
      p: 'On a phone, the home page of ioana-balan.ro took 7.9 seconds to show its main content. Today the same test shows 3.2 seconds, and the performance score has gone up from 61 to 90 out of 100.',
    },
  ],
  sections: [
    {
      title: 'Why speed matters for an events artist',
      blocks: [
        {
          p: 'People looking for a band for their wedding open five or six sites on their phone, usually in the evening, and compare them quickly. A site that sits on a white screen for a few seconds loses the visitor before it shows a single photo or price. Google takes speed into account too when it decides which pages to show on mobile.',
        },
        {
          p: 'Ioana Bălan is a folk music singer for weddings, christenings and private events. Her site was built in WordPress with Elementor, a convenient page builder that loads a lot of extra code unless it is configured carefully.',
        },
      ],
    },
    {
      title: 'What I measured',
      blocks: [
        {
          p: 'I used Google’s PageSpeed Insights, mobile version, on the home page. These are lab tests: a simulated phone on a simulated mobile connection. Google doesn’t have data from real visitors for this site yet, so the figures below are comparable with each other, not a promise for every phone.',
        },
        {
          table: {
            caption: 'PageSpeed Insights, mobile, home page',
            head: ['Measurement (mobile, home page)', 'Before (14.09.2026)', 'After optimisation (14.09.2026)', 'Today (18.12.2026)'],
            rows: [
              ['Performance score', '61', '80', '90'],
              ['First Contentful Paint (FCP)', '4.8 s', '2.6 s', '2.1 s'],
              ['Largest Contentful Paint (LCP)', '7.9 s', '4.7 s', '3.2 s'],
              ['Speed Index', '6.4 s', '2.8 s', '3.3 s'],
              ['Cumulative Layout Shift (CLS)', '0', '0.017', '0.017'],
            ],
          },
        },
      ],
    },
    {
      title: 'What I changed',
      blocks: [
        {
          p: 'On 14.09.2026 I did a round of speed optimisations: the same day, the mobile score went up from 61 to 80, and the main content appeared in 4.7 seconds instead of 7.9.',
        },
        { note: 'The detailed list of the changes made on 14.09.2026 will be added here.' },
        {
          p: 'Since the launch on 10.09.2026 I have added 28 new pages and blog articles. The score kept going up, not down, which means the new pages were built on the same rules.',
        },
      ],
    },
    {
      title: 'What these figures don’t show',
      blocks: [
        {
          list: [
            'They are not sales. A faster site doesn’t bring in clients on its own; it just stops losing them along the way.',
            'An LCP of 3.2 seconds is still above the 2.5-second threshold Google considers “good”. The next step is the content above the fold: the main photo and the heading font.',
            'Lab tests vary from one run to the next. I compare the trend, not a single figure.',
          ],
        },
      ],
    },
    {
      title: 'In short',
      blocks: [
        {
          p: 'If your site is built in WordPress and feels heavy on a phone, run the free test at pagespeed.web.dev. A score under 50 and an LCP over 4 seconds mean you are losing visitors before they see what you do.',
        },
        { cta: 'Book a free 30-minute call and we’ll check your site’s speed together.' },
      ],
    },
  ],
};
