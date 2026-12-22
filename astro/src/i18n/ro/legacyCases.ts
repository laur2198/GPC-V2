// Tile / fact-sheet text of the two live cases kept with the live site's text (data/cases.ts → legacy). Taken from the
// frontmatter of src/content/caseStudies/<entry>.md (client, industry, city, title / sourced deliverable). No figure
// without a source: Kokoro shows none; Ioana shows the delivered pages (a deliverable, allowed by the brief).
export const legacyCases = {
  kokoro: {
    client: 'Kokoro Ju Jitsu Academy',
    sector: 'Arte marțiale / sport copii',
    location: 'Brașov',
    result: 'Rebrand și prezență online',
  },
  ioanaBalan: {
    client: 'Ioana Bălan · Grand Music Events',
    sector: 'Muzică live / evenimente',
    location: 'București',
    result: '20 de pagini de zonă, una pe județ',
  },
};

export type LegacyCases = typeof legacyCases;
