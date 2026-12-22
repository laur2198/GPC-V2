// The five service pages kept from the live site (docs/url-map.csv: same URLs). Text = the live site's existing text
// (src/i18n/legacy/ro.json → services.*), carried over as it is, with ONLY these changes:
//   - eyebrows "// SERVICIU 0N", "// APPROACH"… → magazine kickers ("Rubrică · Google Ads", "Abordare"…);
//   - <title> rebranded (Ribalta); the old "Green Pheonix" titles are gone;
//   - the old audit price (150 €) → {audit}, filled from content.plans.audit (the one price source);
//   - the "Exemplu concret" blocks are removed: Kokoro's figures have no source and the web example named the
//     natural-stone firm (also anonymised in the web approach text). The web page links the sourced Ioana Bălan report instead;
//   - the closing CTA blocks are removed: the global BookingBand closes every inner page;
//   - first person singular ("mă uit", "construiesc"), with the minimal phrase changes that needs: no new claim, no new figure.
// Strings may hold <strong> and <a>: rendered with set:html.
export const serviceDetails = {
  "googleAds": {
    "eyebrow": "Rubrică · Google Ads",
    "h1": "Google Ads. Intent peste interest.",
    "subHeadline": "Search + Performance Max + YouTube. Captez cererea existentă, nu o construiesc din zero. Mai eficient când produsul tău e căutat activ.",
    "meta": {
      "title": "Google Ads: Search, Performance Max, YouTube | Ribalta",
      "description": "Campanii Google Ads intent-based: Search-first, negative keywords agresive, landing page alignment, conversion tracking enhanced."
    },
    "forWho": {
      "heading": "Pentru cine funcționează",
      "goodTitle": "Google Ads e potrivit dacă:",
      "good": [
        "<strong>Produsul tău e căutat activ</strong> — userii știu ce vor, caută cu intent (ex: „instalare aer condiționat Brașov”, „avocat divorț urgent”, „piatră naturală bucătărie”)",
        "<strong>Ai marjă bună per vânzare</strong> — Google CPC e mai mare ca Meta, necesită ROAS-uri agresive",
        "<strong>Site-ul tău e gata pentru conversie</strong> — landing page rapid, clear CTA, trust signals vizibile",
        "<strong>Vrei volume previzibile</strong> — Search Ads scalează predictibil, mai puține surprize ca Meta"
      ],
      "badTitle": "NU e potrivit dacă:",
      "bad": [
        "Produsul tău nu are search demand (categorie nouă, lifestyle aspirational)",
        "Buget media foarte mic — Search are CPC mediu 1-5 EUR în RO, necesită bani pentru testare semnificativă",
        "Site-ul tău nu convertește (Google Ads scoate la suprafață problemele de UX/conversie mai brutal ca Meta)"
      ]
    },
    "approach": {
      "eyebrow": "Abordare",
      "heading": "Strategia mea Google Ads",
      "points": [
        {
          "title": "Search-first, automation second",
          "body": "Clienții buni încep cu campanii Search manuale (Manual CPC sau target CPA), nu cu Performance Max. Construiesc un baseline de date înainte să dau controlul la AI."
        },
        {
          "title": "Negative keywords agresive",
          "body": "30% din munca lunară e curățarea căutărilor irelevante. Buget aruncat în „căutări tangențiale” e pierderea #1 a campaniilor Google."
        },
        {
          "title": "Landing page alignment",
          "body": "Fiecare ad group are landing page dedicat. Mesajul ad-ului = mesajul de pe landing. Quality Score crescut = CPC redus."
        },
        {
          "title": "Performance Max strategic, nu impulsiv",
          "body": "Folosesc PMax doar după ce am un baseline de Search clar. Construiesc asset groups pe semantic themes, nu bulk dump."
        },
        {
          "title": "Conversion tracking enhanced",
          "body": "Enhanced Conversions, server-side tracking, offline conversion import pentru B2B cu sales cycle lung."
        }
      ]
    },
    "deliverables": {
      "eyebrow": "Livrabile",
      "heading": "Ce primești concret",
      "items": [
        {
          "num": "01",
          "title": "Keyword research profund",
          "bullets": [
            "Tool stack: Google Keyword Planner + Ahrefs + Semrush + AnswerThePublic",
            "Cluster pe intent (informational vs commercial vs transactional)",
            "Long-tail keywords cu CPC sustenabil"
          ]
        },
        {
          "num": "02",
          "title": "Account structure curată",
          "bullets": [
            "Campaign separation pe goal (Search Brand / Search Generic / PMax / Display Retargeting)",
            "Ad group structure thematic, NU keyword stuffing"
          ]
        },
        {
          "num": "03",
          "title": "Ad copy testat",
          "bullets": [
            "Responsive Search Ads cu 15 headlines + 4 descriptions per ad group",
            "Testare sistematică, decizii pe date după 14 zile",
            "Aliniere mesaj ad ↔ landing page"
          ]
        },
        {
          "num": "04",
          "title": "Setup tracking complet",
          "bullets": [
            "GA4 + Google Ads conversion tracking",
            "Enhanced Conversions cu first-party data",
            "Offline import dacă ai CRM (Hubspot, Salesforce, Pipedrive)"
          ]
        },
        {
          "num": "05",
          "title": "Negative keywords management",
          "bullets": [
            "Listă inițială bazată pe research",
            "Audit săptămânal Search Terms Report",
            "Listă negative shared între campanii"
          ]
        },
        {
          "num": "06",
          "title": "Performance Max strategic",
          "bullets": [
            "Asset groups pe semantic themes (nu bulk)",
            "Audience signals pentru bootstrap",
            "Brand exclusions clare"
          ]
        },
        {
          "num": "07",
          "title": "Raport lunar cu analiză",
          "bullets": [
            "Performance pe ad group, nu doar campanii",
            "Quality Score trends",
            "Recomandări concrete pentru next month"
          ]
        }
      ]
    },
    "kpi": {
      "eyebrow": "KPI",
      "heading": "Cum măsor succesul",
      "primaryTitle": "Primary",
      "primary": [
        "<strong>CPA</strong> — comparat cu LTV target",
        "<strong>ROAS</strong> pe campanii e-commerce",
        "<strong>Conversion volume calificat</strong> (NU clicks)",
        "Profit margin după ad spend"
      ],
      "secondaryTitle": "Secondary",
      "secondary": [
        "Quality Score (target 7+ pe keywords primary)",
        "Impression Share (search lost — budget vs rank)",
        "CTR per ad group",
        "Conversion rate per landing"
      ],
      "avoidTitle": "NU urmăresc ca scop final",
      "avoid": [
        "Volume de clicks fără context conversion",
        "Position absolute (poziția 1 nu = rentabil)",
        "„Brand awareness” prin Search (pentru asta există Display)"
      ]
    }
  },
  "socialMedia": {
    "eyebrow": "Rubrică · Social media",
    "h1": "Social Media. Prezență organică care vinde.",
    "subHeadline": "Reclamele singure nu vând. Construim împreună fundația organică care multiplică ROI-ul oricărei reclame ulterioare. Content calendar, production, community management.",
    "meta": {
      "title": "Social media: strategie, conținut, comunitate | Ribalta",
      "description": "Prezență organică care vinde: content pillars, 14-day production cycle, community management. Fundația organică care multiplică ROI-ul reclamelor."
    },
    "forWho": {
      "heading": "Pentru cine funcționează",
      "goodTitle": "Social Media management e potrivit dacă:",
      "good": [
        "<strong>Vrei să construiești o prezență de durată</strong>, nu doar reclame on-off",
        "<strong>Înțelegi că rezultatele vin în 3-6 luni</strong>, nu peste noapte",
        "<strong>Poți susține content production</strong> — fie îl produc eu, fie ai resurse interne",
        "<strong>Ai un brand cu personalitate</strong> care merită amplificat (nu generic)"
      ],
      "badTitle": "NU e potrivit dacă:",
      "bad": [
        "Vrei doar „să postezi 3 ori pe săptămână ca să fii prezent” — asta e pierdere de bani, nu strategie",
        "Aștepți ROI direct atribuibil per post (social organic e long-tail)",
        "Refuzi să apari în fața camerei sau să-ți expui echipa (autenticitate e factor critic)"
      ]
    },
    "approach": {
      "eyebrow": "Abordare",
      "heading": "De ce autenticitatea bate producția pompoasă",
      "intro": "În 2026, algoritmii Meta și TikTok penalizează conținutul „publicitar”. Conținutul care performează e real (oameni reali, nu modele de stoc), imperfect (vertical iPhone footage, nu camera 4K cinematic), conversațional (vorbește direct cu audiența) și story-driven (beneficii prin context, nu liste de features).",
      "points": [
        {
          "title": "Audit content existent",
          "body": "Mă uit la ce a performat la tine istoric, ce nu și ce pot replica scalabil."
        },
        {
          "title": "Content pillars definiție",
          "body": "3-4 piloni tematici care acoperă authority + community + conversion."
        },
        {
          "title": "14-day production cycle",
          "body": "Calendar pe 2 săptămâni, producție batch, planificare consistentă."
        },
        {
          "title": "Performance feedback loop",
          "body": "La fiecare 30 de zile evaluez ce funcționează și ajustez pillars/format/frequency."
        }
      ]
    },
    "deliverables": {
      "eyebrow": "Livrabile",
      "heading": "Ce primești concret",
      "items": [
        {
          "num": "01",
          "title": "Strategy document inițial",
          "bullets": [
            "Audience persona definiție",
            "Content pillars (3-4 teme)",
            "Tone of voice guidelines",
            "Competitor benchmark"
          ]
        },
        {
          "num": "02",
          "title": "Content calendar 30 zile",
          "bullets": [
            "Pe platforme (Instagram, Facebook, TikTok, LinkedIn dacă aplicabil)",
            "Mix authority / community / conversion",
            "Hook + caption + visual brief"
          ]
        },
        {
          "num": "03",
          "title": "Content production",
          "bullets": [
            "Reels production (2-3/săpt)",
            "Carousels editorial (1-2/săpt)",
            "Story templates reutilizabile",
            "UGC sourcing dacă aplicabil"
          ]
        },
        {
          "num": "04",
          "title": "Posting + community management",
          "bullets": [
            "Posting în slot-uri optime (data-driven)",
            "Response la comments în max 12h",
            "DM management pentru lead-uri calde",
            "Crisis management dacă apare"
          ]
        },
        {
          "num": "05",
          "title": "Hashtag strategy + Reels optimization",
          "bullets": [
            "Hashtag stacks rotation",
            "Trending sounds research",
            "Reels hook optimization (3 sec rule)"
          ]
        },
        {
          "num": "06",
          "title": "Raport lunar",
          "bullets": [
            "Followers neti + engagement rate",
            "Top performing posts cu analiză",
            "Story-ul lunii + recomandări"
          ]
        }
      ]
    },
    "kpi": {
      "eyebrow": "KPI",
      "heading": "Cum măsor succesul",
      "primaryTitle": "Primary",
      "primary": [
        "<strong>Engagement rate</strong> (lift față de industrie)",
        "Profile visits + website clicks",
        "Saves + shares (intent reali)",
        "Conversions atribuibile (via UTM + last-click)"
      ],
      "secondaryTitle": "Secondary",
      "secondary": [
        "Follower growth net",
        "Reach + impressions",
        "Top performing content patterns"
      ],
      "avoidTitle": "NU urmăresc ca scop final",
      "avoid": [
        "Vanity followers count",
        "Like-uri totale (low intent signal)",
        "Posting frequency pentru „să fii prezent”"
      ]
    }
  },
  "webDev": {
    "eyebrow": "Rubrică · Site‑uri",
    "h1": "Web Development. Site-uri care vând.",
    "subHeadline": "Astro, WordPress și plugin-uri custom. Construiesc site-uri rapide, gândite pentru conversie. De la landing page la e-commerce custom — cu structură care durează.",
    "meta": {
      "title": "Site-uri rapide în Astro și WordPress | Ribalta Studio",
      "description": "Site-uri rapide gândite pentru conversie: Astro pentru performanță, WordPress pentru content, plugin-uri custom. Core Web Vitals 95+, SEO și AEO ready."
    },
    "forWho": {
      "heading": "Pentru cine funcționează",
      "goodTitle": "Lucrez pe web development dacă:",
      "good": [
        "<strong>Vrei un site care produce business</strong>, nu un portfolio decorativ",
        "<strong>Înțelegi că performance contează</strong> — Core Web Vitals afectează SEO și conversie direct",
        "<strong>Vrei ownership real</strong> — domain pe numele tău, hosting profesional, cod documentat",
        "<strong>Ai context de afaceri clar</strong> — știi ce vinzi, cui vinzi, ce trebuie să facă vizitatorul"
      ],
      "badTitle": "NU lucrez dacă:",
      "bad": [
        "Vrei „un site frumos cât mai ieftin” fără criterii business",
        "Refuzi să investești în hosting profesional (sub 25 EUR/lună = performance compromis)",
        "Aștepți să fie gata într-o săptămână cu scope nedefinit"
      ]
    },
    "approach": {
      "eyebrow": "Abordare",
      "heading": "De ce aleg stack-urile pe care le folosesc",
      "intro": "Nu folosesc un singur framework „pentru că asta știu”. Aleg stack-ul în funcție de nevoia ta concretă:",
      "points": [
        {
          "title": "Astro 5 — site-uri statice, multilingve, optimizate AI",
          "body": "Performance maxim (zero JS by default), Core Web Vitals 95+ implicit, SEO și AEO/GEO ready (schema markup nativ), multilingual fără plugin-uri externe, hosting ieftin (Cloudflare, Netlify, Vercel). <strong>Folosit pentru</strong>: marketing sites, landing pages, blog-uri profesionale."
        },
        {
          "title": "WordPress — content management frecvent",
          "body": "E-commerce complex prin WooCommerce, multi-author blog cu workflow editorial, forms și integrări CRM extensive, plugin-uri custom dezvoltate de mine. <strong>Folosit pentru</strong>: e-commerce, site-uri cu update zilnic, integrări business complex."
        },
        {
          "title": "Plugin-uri WordPress custom — funcționalități unice",
          "body": "Dezvoltate de la zero, nu adaptate din shelf. Cod documentat și menținut, admin panel propriu pentru control non-tehnic. <strong>Exemplu real</strong>: calculatorul de preț pentru o firmă de piatră naturală din Brașov (config piese piatră direct pe site, cotații automate, documentație tehnică pentru producție)."
        }
      ]
    },
    "deliverables": {
      "eyebrow": "Livrabile",
      "heading": "Ce primești concret",
      "items": [
        {
          "num": "01",
          "title": "Discovery + Strategy",
          "bullets": [
            "Wireframes funcționale (NU template-uri prefabricate)",
            "User flow mapping (cine vine, ce face, unde converte)",
            "Conținut audit (ce ai, ce trebuie creat)"
          ]
        },
        {
          "num": "02",
          "title": "Design system custom",
          "bullets": [
            "Paletă culori adaptată brand-ului",
            "Typography rules (max 2 family fonts)",
            "Components library reutilizabil",
            "Mobile-first responsive"
          ]
        },
        {
          "num": "03",
          "title": "Development",
          "bullets": [
            "Cod scris de la zero (NU template-uri tema)",
            "Component-based architecture",
            "Performance budget: Lighthouse 95+ pe toate paginile",
            "Accessibility WCAG 2.1 AA compliant"
          ]
        },
        {
          "num": "04",
          "title": "SEO + AEO/GEO Setup",
          "bullets": [
            "Schema markup complet (Organization, LocalBusiness, FAQPage, etc.)",
            "Open Graph + Twitter Cards optimizate",
            "Sitemap XML + robots.txt configurate",
            "llms.txt pentru AI search engines",
            "hreflang dacă e multilingv"
          ]
        },
        {
          "num": "05",
          "title": "Integrări",
          "bullets": [
            "Forms cu CRM/email marketing (Mailerlite, ActiveCampaign, Hubspot)",
            "Analytics (GA4 + Microsoft Clarity pentru heatmaps)",
            "Pixel-uri tracking (Meta, Google, TikTok)",
            "Payment processors dacă aplicabil (Stripe, Netopia, EuPlatesc)"
          ]
        },
        {
          "num": "06",
          "title": "Hand-off + Training",
          "bullets": [
            "Documentație tehnică completă",
            "Training video pentru admin panel (dacă WordPress)",
            "Hosting setup recomandat (te ghidez prin contractare)",
            "30 zile suport post-lansare inclus"
          ]
        }
      ]
    },
    "kpi": {
      "eyebrow": "KPI",
      "heading": "Cum măsor succesul",
      "primaryTitle": "Primary",
      "primary": [
        "<strong>Conversion rate</strong> (formular completat / vânzare / call booked)",
        "Bounce rate (sub 50% landing, sub 60% bloguri)",
        "Core Web Vitals scores (LCP, FID, CLS în „Good”)",
        "Time to interactive (sub 3 sec)"
      ],
      "secondaryTitle": "Secondary",
      "secondary": [
        "Organic search traffic growth",
        "Pages per session",
        "Goal completions GA4"
      ],
      "avoidTitle": "NU urmăresc ca scop final",
      "avoid": [
        "„Cât de frumos arată” (subiectiv, irelevant business)",
        "Page views totale fără context conversion",
        "Vanity awards (Awwwards, etc.)"
      ]
    }
  },
  "strategyAudit": {
    "eyebrow": "Rubrică · Strategie și audit",
    "h1": "Strategie & Audit. Înainte de execuție.",
    "subHeadline": "Discovery + audit ecosistem + plan personalizat. Diferența între „agenție care apasă butoane” și „agenție care produce rezultate” începe aici.",
    "meta": {
      "title": "Strategie și audit de marketing | Ribalta Studio",
      "description": "Audit ecosistem pe 5 axe (site, ads, organic, competiție, tracking), recomandări ICE, roadmap 3-6-12 luni. Discovery call gratuit."
    },
    "forWho": {
      "heading": "Pentru cine funcționează",
      "goodTitle": "Strategy & Audit e potrivit dacă:",
      "good": [
        "<strong>Vrei să iei decizii bazate pe date</strong>, nu pe intuiții sau presiune de vânzare",
        "<strong>Te-ai săturat de propuneri generice</strong> primite de la alte agenții (același template, doar logo schimbat)",
        "<strong>Ai un buget pe care vrei să-l investești cu cap</strong> — nu să-l împrăștii pe canale care nu funcționează",
        "<strong>Operezi o afacere serioasă</strong> care merită analiză profesională, nu ghicit"
      ],
      "badTitle": "NU e potrivit dacă:",
      "bad": [
        "Vrei doar validare pentru o decizie deja luată („spune-mi că am dreptate”)",
        "Refuzi să auzi feedback dur („dar competiția face X, de ce nu și eu”)",
        "Aștepți „strategie” în 30 minute (analiza serioasă durează 1-2 săptămâni)"
      ]
    },
    "approach": {
      "eyebrow": "Abordare",
      "heading": "Ce fac diferit de alte agenții",
      "intro": "Auditurile generice pe care le primești sunt în mare parte content template + screenshot-uri din Lighthouse. NU asta fac eu.",
      "points": [
        {
          "title": "Discovery call profund",
          "body": "60-90 min, nu 30 — întrebări care demontează presupunerile, nu confirmă ce vrei să auzi."
        },
        {
          "title": "Audit pe 5 axe paralele",
          "body": "Site, Ads, Organic, Competition, Tracking. Fiecare cu metodologie clară."
        },
        {
          "title": "Sinteză strategică",
          "body": "Nu listă de „issues to fix” generic, ci prioritizare bazată pe ICE framework (Impact × Confidence × Ease)."
        },
        {
          "title": "Roadmap personalizat",
          "body": "Plan pe 3-6-12 luni cu milestone-uri concrete, nu „vom face marketing digital”."
        },
        {
          "title": "Decision criteria documente",
          "body": "Ce trebuie să fie adevărat ca să continuăm pe direcția X și ce semnale ne fac să pivotăm."
        }
      ]
    },
    "deliverables": {
      "eyebrow": "Livrabile",
      "heading": "Ce primești concret",
      "items": [
        {
          "num": "01",
          "title": "Discovery document",
          "bullets": [
            "Sinteza conversației: ce vrei, ce ai, ce blochezi",
            "Hypothese inițiale (testabile, nu vorbe goale)",
            "Constrains (buget, timeline, resurse)"
          ]
        },
        {
          "num": "02",
          "title": "Audit ecosistem complet (10-20 pagini)",
          "bullets": [
            "<strong>Site</strong>: performance, SEO on-page + technical, UX/CRO, accessibility, AEO/GEO readiness",
            "<strong>Ads</strong>: structure conturi Meta + Google, audience strategy, creative inventory, tracking quality, budget allocation",
            "<strong>Organic</strong>: social media, engagement vs benchmarks, content consistency, Google My Business + reviews",
            "<strong>Competition</strong>: 3-5 competitori, ad spend visibility (Meta Ad Library), organic positioning, gaps",
            "<strong>Tracking</strong>: GA4 verification, pixel-uri data quality, Conversions API status, GDPR compliance"
          ]
        },
        {
          "num": "03",
          "title": "Recomandări prioritizate (ICE framework)",
          "bullets": [
            "Quick wins (high impact, low effort) — 5-10 acțiuni",
            "Strategic moves (high impact, moderate effort) — 3-5 inițiative",
            "Long-term plays (high impact, high effort) — 1-2 directives"
          ]
        },
        {
          "num": "04",
          "title": "Roadmap 3-6-12 luni",
          "bullets": [
            "Milestone-uri concrete cu KPI",
            "Budget recomandat per canal",
            "Risk factors + mitigation strategies",
            "Decision points clear (când evaluăm, când pivotăm)"
          ]
        },
        {
          "num": "05",
          "title": "Strategy session live (90 min)",
          "bullets": [
            "Walk-through document",
            "Întrebări de la tine, răspunsuri argumentate",
            "Adjustment-uri pe baza priorităților tale"
          ]
        }
      ]
    },
    "kpi": {
      "eyebrow": "KPI",
      "heading": "Cum măsor succesul",
      "intro": "Audit/Strategy nu produce direct revenue — produce decizii informate. Măsurarea succesului:",
      "primaryTitle": "Criterii de calitate audit",
      "primary": [
        "Identifici minimum 3 oportunități pe care nu le vedeai înainte",
        "Înțelegi de ce X canal funcționează/nu funcționează (nu doar CĂ)",
        "Ai roadmap clear pe 6 luni cu decision points"
      ],
      "secondaryTitle": "ROI pe termen lung",
      "secondary": [
        "Decizii financiare informate (unde investești, unde tai)",
        "Evitarea greșelilor scumpe (campanii prost gândite, site refacut de 3 ori)",
        "Velocity de execuție crescut"
      ],
      "avoidTitle": "Ce NU e",
      "avoid": [
        "Validare pentru o decizie deja luată",
        "Template generic cu logo schimbat",
        "„Strategie” livrată în 30 minute"
      ]
    },
    "format": {
      "eyebrow": "Format",
      "heading": "Cum se contractează",
      "paragraphs": [
        "<strong>Discovery call de 30 de minute — gratuit.</strong> Ascult întâi, apoi evaluez dacă ne potrivim.",
        "<strong>Audit standalone</strong> — proiect punctual. Document complet, livrabile concrete, fără obligație de continuare.",
        "<strong>Audit complet — {audit}, livrare 48h.</strong> Se scade integral din prima factură dacă lucrăm împreună.",
        "Prețurile de pornire sunt pe pagina de <a href=\"/preturi/\" class=\"link-underline\">Prețuri</a>. Prețul final îl stabilim după discovery call, pentru că depinde de scope: audit Meta Ads simplu ≠ audit ecosistem complet 5 axe; discovery 60 min ≠ workshop strategic 2 zile. Îți spun onest cât costă pentru cazul tău concret."
      ]
    }
  },
  "contentProduction": {
    "eyebrow": "Rubrică · Producție de conținut",
    "h1": "Content Production. Conținut care performează.",
    "subHeadline": "Reels, UGC, carousels, fotografie de produs. Produc conținut autentic care funcționează pe algoritmii moderni — nu video-uri pompoase pe care nimeni nu le urmărește.",
    "meta": {
      "title": "Producție de conținut: Reels, UGC, foto | Ribalta",
      "description": "Conținut autentic care performează pe algoritmii moderni: Reels, TikToks, carousels, UGC sourcing, fotografie produs. Production in-house, fără stock."
    },
    "forWho": {
      "heading": "Pentru cine funcționează",
      "goodTitle": "Content production e potrivit dacă:",
      "good": [
        "<strong>Vrei content cu personalitate</strong>, nu generic de stock",
        "<strong>Ești dispus să apari în fața camerei</strong> (sau ai cineva din echipă) — autenticitatea bate producția",
        "<strong>Înțelegi că procesul iterativ</strong> — primele Reels nu vor avea 1M views",
        "<strong>Ai un produs/serviciu cu storyline</strong> care merită spus"
      ],
      "badTitle": "NU e potrivit dacă:",
      "bad": [
        "Vrei să rămâi 100% anonim (face brands au șansă redusă de a câștiga pe TikTok și Reels)",
        "Aștepți „viral content guaranteed” — promisiunile astea sunt mereu false",
        "Refuzi să-ți expui produsul real (UGC funcționează doar cu produs real)"
      ]
    },
    "approach": {
      "eyebrow": "Abordare",
      "heading": "De ce content-ul de agenție clasic nu funcționează în 2026",
      "intro": "Algoritmii Meta și TikTok detectează „content publicitar” prin: cinematic camera angles, stock music generic, color grading exagerat, voice-over fără personalitate, branding heavy, production value evident „agency-made”. Conținutul care câștigă e vertical iPhone footage, hook în primele 3 secunde, story-driven, person-led, music trending platform-native, casual voice-over.",
      "points": [
        {
          "body": "Asta nu înseamnă „neglijent” — înseamnă „polished în direcția potrivită”. Produc cu cap, optimizez pentru platformă, nu pentru reel showcase."
        }
      ]
    },
    "deliverables": {
      "eyebrow": "Livrabile",
      "heading": "Ce produc concret",
      "items": [
        {
          "num": "01",
          "title": "Reels (Instagram + Facebook)",
          "bullets": [
            "8-15 secunde optimal pentru engagement",
            "Hook în primele 3 secunde",
            "Captions burned-in (audio off optimization)",
            "Vertical 9:16, music trending platform-native",
            "Production: 4-8 Reels/lună standard"
          ]
        },
        {
          "num": "02",
          "title": "TikToks",
          "bullets": [
            "Format nativ TikTok (NU repost direct din Reels)",
            "Trends research săptămânal",
            "Sounds research pentru hook",
            "Duet/stitch opportunities",
            "Production: 6-12 TikToks/lună standard"
          ]
        },
        {
          "num": "03",
          "title": "Carousels editoriale",
          "bullets": [
            "5-10 slide-uri pe topic specific",
            "Hook puternic primul slide",
            "Save-worthy content (educative, tips, frameworks)",
            "Branded subtle, nu overwhelming",
            "Production: 4-6 carousels/lună"
          ]
        },
        {
          "num": "04",
          "title": "UGC sourcing & coaching",
          "bullets": [
            "Recrutare creators relevanți pentru nișa ta",
            "Briefuri detaliate, NU „fă ce vrei”",
            "Coaching pe hook + storyline",
            "Review + feedback iterative",
            "Production: 2-4 UGC/lună depending budget"
          ]
        },
        {
          "num": "05",
          "title": "Fotografie produs (dacă e cazul)",
          "bullets": [
            "In-studio dacă ai produs fizic",
            "Lifestyle photography pentru lookbook",
            "Detail shots pentru e-commerce",
            "Mockups pentru landing pages"
          ]
        },
        {
          "num": "06",
          "title": "Strategy & coaching",
          "bullets": [
            "Content pillars definiție",
            "Hook frameworks documentate",
            "Voice & tone guide pentru consistency",
            "Coaching pentru tine sau echipa ta"
          ]
        }
      ]
    },
    "kpi": {
      "eyebrow": "KPI",
      "heading": "Cum măsor succesul",
      "primaryTitle": "Primary",
      "primary": [
        "Reach + impressions per post (vs baseline cont)",
        "<strong>Engagement rate</strong> (lift față de benchmark)",
        "Saves + shares (intent signal real)",
        "Profile visits + website clicks (atribuibile)"
      ],
      "secondaryTitle": "Secondary",
      "secondary": [
        "Followers organici neti",
        "Reels plays + completion rate",
        "Comment quality (depth signal)"
      ],
      "avoidTitle": "NU urmăresc ca scop final",
      "avoid": [
        "„Viral” video singular (efemer, irrepetabil)",
        "Like-uri totale (low intent signal)",
        "Production polish per se („funcționează” > „arată cinematic”)"
      ]
    }
  }
};

export type ServiceDetails = typeof serviceDetails;
export type ServiceDetailKey = keyof ServiceDetails;
