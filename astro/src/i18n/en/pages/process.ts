import type { process as Ro } from '../../ro/pages/process';

// EN: the Process page. Step names and short texts come from content.process.steps; this adds each step's detail.
export const process: typeof Ro = {
  meta: {
    title: 'Brasov marketing process: 5 steps to results | Ribalta',
    description: 'Discovery call, audit, strategy, execution, monthly report, optimisation. You know up front what comes next, who does the work and when you hear from me.',
  },
  title: 'From the first call to results.',
  folio: 'The process',
  hero: {
    eyebrow: 'The process · About',
    lead: 'Five steps, the same for every client. You know from the start what comes next, who does the work and when you hear from me.',
    primary: 'Start with step 1',
    indexLabel: 'The five steps',
  },
  overview: {
    folio: 'In short',
    eyebrow: 'In short',
    title: 'A clear path, no surprises.',
    intro: 'Every step has a result you can see. We don’t move on until the one before is done.',
  },
  backstage: {
    folio: 'Backstage',
    eyebrow: 'Backstage',
    title: 'What two of the steps look like.',
    stepLabel: 'Step',
    linkLabel: 'Read the step',
    items: [
      {
        anchor: 'audit-si-strategie',
        text: 'Before any page or campaign, the plan goes down on paper: pages, messages, priorities, in the order that matters.',
        slot: '[Planul pe hârtie – fotografie reală de adăugat]',
        note: 'a real photo from an audit',
      },
      {
        anchor: 'executie',
        text: 'Photos and videos are shot at your place, with the light set for your product. No stock images.',
        slot: '[Laurențiu filmând pentru un client – fotografie reală de adăugat]',
        note: 'a real photo from a shoot',
      },
    ],
  },
  detail: {
    folio: 'In detail',
    eyebrow: 'In detail',
    title: 'What happens at each step.',
    durationLabel: 'Duration',
    youGetLabel: 'What you get',
    steps: [
      {
        anchor: 'apel-de-descoperire',
        duration: '30 minutes, free',
        text: 'We talk about your business: what you sell, to whom, what you’ve tried so far and where you want to get. If I can’t help you, I tell you straight away, on the spot.',
        gets: ['An honest answer: are we a fit or not', 'First observations on what you already have', 'The next steps, if we go ahead'],
      },
      {
        anchor: 'audit-si-strategie',
        duration: 'The audit is delivered in 48 hours',
        text: 'I look at the website, the social pages and the ads, then propose a plan with priorities and a budget. I don’t start anything without this step.',
        gets: ['Video and written report', 'Recommendations in order of priority', '3, 6 and 12-month plan'],
      },
      {
        anchor: 'executie',
        duration: 'Depends on the project, agreed after the audit',
        text: 'I build what we agreed: the website, the content, the campaigns. I show you what I’m doing along the way and ask for your view before anything important.',
        gets: ['Working directly with me, no middlemen', 'The domain and accounts in your name', 'Materials approved by you before publishing'],
      },
      {
        anchor: 'raportare-lunara',
        duration: 'Once a month',
        text: 'A short report, written in plain words. No screenshots without explanations and no figures put there just to look good.',
        gets: ['What worked and what didn’t', 'How much you spent and what you got for it', 'What comes next month'],
      },
      {
        anchor: 'optimizare',
        duration: 'Ongoing; ads, weekly',
        text: 'We keep what brings in clients and drop what doesn’t. We increase budget and effort only where the figures justify it.',
        gets: ['Weekly ad optimisation', 'Testing messages and audiences', 'Decisions based on data, not impressions'],
      },
    ],
  },
  faq: {
    folio: 'Questions',
    eyebrow: 'Questions about the process',
    title: 'What people ask me before we start.',
    items: [
      {
        q: 'What happens if we’re not a fit after the call?',
        a: 'Nothing. The call is free and commits you to nothing. If I’m not the right person for what you need, I tell you honestly and, when I can, I tell you what to look for elsewhere.',
      },
      {
        q: 'Can I skip the audit and go straight to the ads?',
        a: 'No. Strategy comes before execution: without an audit I don’t know what needs fixing, and the ad money can go to a website or a profile that doesn’t convince.',
      },
      {
        q: 'How much does the audit cost?',
        a: 'The audit costs {audit} and is deducted from your first subscription invoice, if we keep working together.',
      },
      {
        q: 'Who actually handles my project?',
        a: 'I do, Laurențiu. You work directly with me at every step, from the first call to the monthly report.',
      },
      {
        q: 'What do I need to get started?',
        a: 'Access to the accounts you already have (website, social pages, ads), a few answers about your clients and someone on your side who can approve the materials.',
      },
    ],
  },
};
