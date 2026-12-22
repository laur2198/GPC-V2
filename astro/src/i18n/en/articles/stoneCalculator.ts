// EN: article body — the price calculator built for an anonymous natural-stone company (no name, no real prices).
import type { ArticleContent } from '../../richBlocks';

export const stoneCalculator: ArticleContent = {
  intro: [
    {
      p: 'For many clients of a natural-stone company, the first question is the same: “how much would my worktop cost?”. I built a calculator right on the site that gives an indicative price for worktops, fireplaces, stairs and window sills, before the person asks for a quote.',
    },
    {
      slot: {
        kind: 'image',
        label: '[Imagine – de adăugat]',
        note: 'The calculator on the site, without the company’s name and without real prices.',
      },
    },
  ],
  sections: [
    {
      title: 'Why a calculator',
      blocks: [
        {
          p: 'The price of stone depends on the material, the dimensions, the thickness and the finishes. Without a rough idea of the price, many visitors don’t ask for a quote for fear it’s too expensive, while others ask for quotes on projects they can’t afford. An indicative price filters both.',
        },
      ],
    },
    {
      title: 'How it works',
      blocks: [
        {
          list: [
            'A custom WordPress plugin, connected to WooCommerce, so the prices come from the same place where the company keeps its products.',
            'Separate modules for each type of job: worktop, fireplace, stairs, window sill. Each has its own calculation rules.',
            'Pricing rules: material, dimensions and finishes, separately for each type of job.',
          ],
        },
      ],
    },
    {
      title: 'What we don’t know yet',
      blocks: [
        {
          p: 'There is no data on how many calculations were made and how many turned into quote requests. For that, each calculation would need to be measured as an event in GA4.',
        },
        { cta: 'Do your clients always ask “how much does it cost?” before they request a quote? Book a call and we’ll see whether a calculator would help you.' },
      ],
    },
  ],
};
