// EN: article body — closing a duplicate Google Maps profile (general and anonymous: no name, city, field or figures).
import type { ArticleContent } from '../../richBlocks';

export const duplicateProfiles: ArticleContent = {
  intro: [
    {
      p: 'When a business has two profiles on Google Maps, clients can land on the wrong one: with a different phone number, different opening hours or a lower rating. In a recent project for a professional services office I found exactly this situation and solved it by closing the old profile.',
    },
  ],
  sections: [
    {
      title: 'How a duplicate profile appears',
      blocks: [
        {
          list: [
            'The business moved or changed its name, and someone created a new profile instead of updating the old one.',
            'An employee, a client or a listings platform added the business to the map without knowing it was already there.',
            'The owner lost access to the original profile and created another one.',
          ],
        },
      ],
    },
    {
      title: 'What I found',
      blocks: [
        {
          p: 'The business had two active profiles. The correct one was managed by the client. The second, older one had a visibly lower rating and a link to an online directory, not to the business’s site.',
        },
      ],
    },
    {
      title: 'What I did',
      blocks: [
        {
          steps: [
            'I checked which profile the client controls and which one has the correct details: address, phone, opening hours, site.',
            'I requested the closure of the old profile, now marked in Google as “Permanently closed”.',
          ],
        },
      ],
    },
    {
      title: 'What happened next',
      blocks: [
        {
          p: 'The old profile now appears on Google Maps with the label “Permanently closed”. It doesn’t disappear completely, and its reviews stay there; they don’t move to the correct profile. But anyone who lands on it sees straight away that it isn’t the active location.',
        },
      ],
    },
    {
      title: 'What to check for your business',
      blocks: [
        {
          steps: [
            'Search for your business name on Google Maps and on Google, in several variants (with and without first name, with the old name).',
            'If two profiles show up, check which one you control from your Google account.',
            'For the one you don’t control, suggest marking it as closed or as a duplicate; on the correct one, fill in everything.',
          ],
        },
        { cta: 'Not sure how many profiles your business has on Google? Book a 30-minute call and we’ll check together.' },
      ],
    },
  ],
};
