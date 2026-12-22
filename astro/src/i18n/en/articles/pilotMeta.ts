// EN: article body — a small Meta Ads traffic pilot for an anonymous natural-stone company in Brașov (May 2026).
// Same figures as content.pilot: change them together.
import type { ArticleContent } from '../../richBlocks';

export const pilotMeta: ArticleContent = {
  intro: [
    {
      p: 'With 750 lei spent on Meta Ads in May 2026, the site of a natural-stone company in Brașov got 855 visits, or about 0.88 lei per visit. It isn’t a spectacular result; it is a realistic starting price for a company that had never run ads before.',
    },
  ],
  sections: [
    {
      title: 'Why a traffic pilot',
      blocks: [
        {
          p: 'The company sells stone worktops, fireplaces, stairs and window sills. The ad account had no history, so we didn’t know what it costs to bring an interested person to the site. I started with a single traffic campaign on a small budget, to find out the real cost before asking for leads.',
        },
      ],
    },
    {
      title: 'The results',
      blocks: [
        {
          table: {
            caption: 'Meta Ads traffic pilot, May 2026',
            head: ['Metric', 'Value'],
            rows: [
              ['Spent', '750.70 lei'],
              ['Landing page views', '855'],
              ['Cost per visit', '0.88 lei'],
              ['Link clicks', '1,097'],
              ['Cost per link click', '0.68 lei'],
              ['Link CTR', '2.03%'],
              ['Cost per 1,000 impressions (CPM)', '13.86 lei'],
            ],
          },
        },
        { note: 'Traffic campaign, ended on 18.05.2026. Source: the Meta Ads export.' },
      ],
    },
    {
      title: 'Two things I checked before writing them down',
      blocks: [
        {
          points: [
            {
              title: 'A click is not a visit.',
              text: 'Of 1,097 clicks, 855 led to a loaded page. The rest left before the site opened. That’s why I report the cost per visit (0.88 lei), not just the cost per click (0.68 lei).',
            },
            {
              title: '“All clicks” inflate the results.',
              text: 'Meta also counts clicks on the image or on the page name. On the same account, the cost per all clicks came out lower than the cost per link click, and it would have looked better in a report. I don’t use it.',
            },
          ],
        },
      ],
    },
    {
      title: 'What we don’t know',
      blocks: [
        {
          points: [
            {
              title: 'How many quote requests came from these visits.',
              text: 'The campaign was a traffic campaign, not a lead campaign, and we don’t have the number of requests received in that period.',
            },
            {
              title: 'What visitors did on the site.',
              text: 'That needs GA4 set up with events (form sent, call, WhatsApp).',
            },
          ],
        },
      ],
    },
    {
      title: 'What it tells you about your business',
      blocks: [
        {
          p: 'If you’re starting with ads, a small traffic pilot gives you the price of a visit in your market. With that price you can work out what a client would cost you, if you know what share of visitors ask for a quote.',
        },
        { cta: 'Want to know what a client from ads would cost you? Book a 30-minute call.' },
      ],
    },
  ],
};
