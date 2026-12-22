# Lansare Ribalta Studio

Lansarea are doi pași:

1. **Pasul 1:** branch-ul `ribalta` intră în `main`. Site-ul nou apare pe **greenpheonixconcept.com**.
2. **Pasul 2:** la 1–2 săptămâni după pasul 1, site-ul se mută pe **ribalta.ro**.

Cloudflare Pages construiește din `astro/`. Fișierele HTML vechi din rădăcina repo-ului și `DEPLOY_GUIDE.md` nu se folosesc și nu au fost atinse.

Starea verificărilor din faza 5 (build local + `wrangler pages dev`) este la finalul documentului.

---

## A. Înainte de merge: verificări manuale

### A1. Setarea de preview din Cloudflare
Mergi în Cloudflare → Workers & Pages → proiectul site-ului → **Settings**.

- [ ] **Build configuration:**
  - root directory: `astro`;
  - build command: `npm run build`;
  - build output: `dist`.
- [ ] **Production branch:** `main`.
- [ ] **Preview branches:** fie „All non-production branches”, fie „Custom” cu `ribalta` inclus.
- [ ] **Bindings → KV namespace `CONSENT_LOG`:** trebuie legat **și pe Preview**, nu doar pe Production. Bindings-urile sunt separate pe fiecare mediu. Fără el, `/api/consent` răspunde tot 204, dar nu scrie nimic, iar în log apare `[consent] …`.
- [ ] **Variabile de mediu:** nu e nevoie de niciuna. Pe preview ciornele apar singure, pentru că `CF_PAGES_BRANCH` ≠ `main`. Ca să vezi preview-ul exact ca în producție, pune `SHOW_DRAFTS=false` pe Preview.
- [ ] Deschide ultimul deployment al branch-ului `ribalta` (`https://ribalta.<proiect>.pages.dev`) și verifică că build-ul a trecut.

### A2. Testul formularului pe preview
- [ ] **Formspree → formularul `mjgznoda` → Settings → Domains:** dacă e restricționat la greenpheonixconcept.com, adaugă temporar domeniul de preview `*.pages.dev`. Altfel mesajul de test e refuzat.
- [ ] Trimite câte un mesaj din `/contact/`, `/en/contact/` și `/it/contact/`. Fiecare trebuie să ajungă pe pagina de mulțumire din aceeași limbă: `/multumim/`, `/en/thank-you/`, `/it/grazie/`.
- [ ] **Testul fără JavaScript** e opțional. Câmpul `_next` trimite la **domeniul de producție**, deci înainte de merge ajungi pe pagina de mulțumire a site-ului vechi. E normal.
- [ ] Trimite un mesaj cu email greșit și unul fără nume. Trebuie să apară erorile sub câmpuri și lista de erori sus, iar formularul nu se trimite.
- [ ] În Formspree, câmpul-capcană `_gotcha` trebuie să rămână gol.

### A3. Verificare Formspree
Formularul trimite exact câmpurile de mai jos. Actualizează filtrele, șabloanele de email și integrările după ele.

| Câmp | Conținut |
|---|---|
| `name` | obligatoriu |
| `email` | obligatoriu (Formspree îl folosește ca reply-to) |
| `phone` | opțional |
| `service` | numele **românesc** al serviciului, în toate limbile: „Nu știu încă”, „Social media”, „Meta Ads”, „Google Ads”, „Producție de conținut”, „Site-uri web”, „Strategie și audit”. Eticheta afișată e tradusă. |
| `message` | textul mesajului |
| `_subject` | „Mesaj nou de pe site (Ribalta Studio, RO)” / „… EN)” / „… IT)” |
| `_language` | `ro`, `en` sau `it` |
| `_next` | pagina de mulțumire a limbii (URL absolut, pe greenpheonixconcept.com) |
| `_gotcha` | câmp-capcană anti-spam (gol la oamenii reali) |

- [ ] Verifică în căsuța de email că mesajul de test arată bine cu noile nume de câmpuri.
- [ ] Dacă ai adăugat `*.pages.dev` la A2, scoate-l după test.

### A4. Verificarea italianei (și a englezei)
Cineva care vorbește nativ ar trebui să citească măcar paginile:
- [ ] Acasă, Servicii, Meta Ads, Prețuri, Contact, Despre, Procesul;
- [ ] cele 5 pagini de servicii;
- [ ] cele 4 articole Ribalta;
- [ ] studiile Kokoro, Ioana, BYG.

Lucruri de verificat cu atenție:
- [ ] **IT:** „reportage” pentru studiile de caz, „provincia” pentru județ, „Bucarest”, „Non siamo soggetti a IVA, quindi i prezzi mostrati sono finali.”, datele scrise 14/09/2026.
- [ ] **EN:** „feature” pentru studiile de caz, „Bucharest”, „We are not VAT-registered, so the prices shown are final.”
- [ ] **Titlurile SEO EN/IT** încep cu „Brasov” pe paginile fixe și pe paginile de servicii. La articole și studii de caz titlul pornește de la subiect.

### A5. Ultima verificare vizuală pe preview
- [ ] Bannerul de cookies:
  - „Accept toate” apoi reîncarci pagina: bannerul nu mai apare;
  - din footer, „Setări cookie” → oprești categoriile → Salvezi: cookie-urile `_ga`, `_fbp`, `_ttp`, `_clck` dispar.
- [ ] În Cloudflare → KV → `CONSENT_LOG` apar înregistrări `consent:<data>:<id>:<ms>` (doar dacă bindingul e pus pe Preview).
- [ ] Meniul de pe telefon, schimbarea limbii pe un articol (trebuie să ducă la articolul tradus) și filtrele din Portofoliu.

---

## B. Merge-ul în `main` (pasul 1)

1. Pe GitHub, deschide un Pull Request din `ribalta` în `main` (repo `laur2198/gpc-v2`).
2. Verifică în „Files changed” că nu intră nimic nedorit:
   - `_ribalta-src/` e în `.gitignore`;
   - capturile și rapoartele Lighthouse din `docs/` sunt doar locale.
3. Alege **„Create a merge commit”**. Păstrează istoricul fazelor, ca să poți reveni la oricare dintre ele.
4. Imediat după merge, urmărește în Cloudflare → Deployments build-ul de producție pentru `main`. Durează câteva minute.
5. **Verificări rapide pe producție.** Toate comenzile trebuie să dea codul din comentariu.

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://greenpheonixconcept.com/
```

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://greenpheonixconcept.com/portofoliu/lemet-stone-plugin-marketing/
```

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://greenpheonixconcept.com/servicii-ads.html
```

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://greenpheonixconcept.com/sitemap-index.xml
```

Primul și ultimul răspund cu `200`. Cele două redirecturi răspund cu `301`, spre `/blog/calculator-pret-piatra-naturala/` și `/servicii/meta-ads/`.

6. **Formularul pe producție:** un mesaj real de test din RO.
7. **Consimțământul pe producție:** acceptă bannerul, apoi verifică în KV `CONSENT_LOG`, pe Production, că a apărut o înregistrare nouă.
8. **Google Search Console** (proprietatea greenpheonixconcept.com):
   - trimite din nou `sitemap-index.xml`;
   - inspectează și cere indexare pentru `/`, `/en/`, `/it/`, `/preturi/` și cele 4 articole noi.
9. **Primele 7–14 zile:**
   - în Search Console → Pages, urmărește erorile 404 și „Redirect error”;
   - în GA4, verifică că vin `page_view` și `form_submit`.

**Dacă ceva merge prost:** Cloudflare → Deployments → deployment-ul anterior al `main` → „Rollback to this deployment”. Revenirea e instantanee și nu atinge git-ul.

---

## C. Mutarea pe ribalta.ro (pasul 2): lista de modificări, NEAPLICATĂ

Ordinea contează. Domeniul vechi rămâne activ și redirecționează **definitiv (301), pagină cu pagină**.

### C0. Pregătire în cod (recomandat, înainte de C1)
Domeniul e scris de mână în **~70 de locuri** din 25 de fișiere: views, BaseLayout, ContactForm, data, legal, scripturi. Recomand un singur `SITE` exportat (de ex. din `src/data/site.ts`), folosit peste tot în locul șirului literal. Așa, C1 devine o modificare de o linie. Se poate face și se poate verifica pe domeniul actual, fără niciun efect vizibil.

### C1. Cod și conținut
- [ ] `astro/astro.config.mjs`: `const SITE = 'https://ribalta.ro'`. De aici vin canonical, hreflang, sitemap și `og:url`.
- [ ] `astro/scripts/check-hreflang.py` și `check-sitemap.py`: `SITE = 'https://ribalta.ro'`.
- [ ] **Șirurile literale `https://greenpheonixconcept.com`** (dacă nu s-a făcut C0) din:
  - `src/layouts/BaseLayout.astro` (JSON-LD `@id`, `url`);
  - `src/views/**` (JSON-LD Service, Article, ItemList, ContactPage);
  - `src/sections/contact/ContactForm.astro` (`_next`);
  - `src/data/site.ts`, `src/data/posts.ts`, `src/data/work.ts`;
  - `src/components/LegalDoc.astro`.
- [ ] `public/robots.txt`: `Sitemap: https://ribalta.ro/sitemap-index.xml`.
- [ ] `public/llms.txt`, `public/en/llms.txt`, `public/it/llms.txt`: toate linkurile spre ribalta.ro și adresa de email nouă.
- [ ] **Email:** `contact@greenpheonixconcept.com` apare în:
  - `src/data/site.ts` (sursa pentru footer, contact și JSON-LD);
  - `src/i18n/ro/common.ts`, `src/i18n/ro/pages/privacy.ts`;
  - `src/data/legal/legal.{ro,en,it}.ts` (de 32 de ori în total);
  - cele 3 fișiere `llms.txt`.
  Înlocuiește-l cu adresa nouă, după ce căsuța nouă primește și trimite mail (MX + SPF/DKIM).
- [ ] **Politicile legale** menționează domeniul („Ce cookies folosim pe greenpheonixconcept.com…”) și adresa de email. Actualizează-le și schimbă `lastUpdated` în `src/data/legal/legal.*.ts`. Data e și versiunea politicii trimisă în jurnalul de consimțământ. Operatorul rămâne Green Pheonix Concept SRL.
- [ ] **Conturile sociale** din JSON-LD `sameAs` (`instagram.com/green_pheonix_`, `tiktok.com/@green.pheonix.concept`): se schimbă doar dacă redenumești conturile.

### C2. Cloudflare
- [ ] **Pages → Custom domains:** adaugă `ribalta.ro` și `www.ribalta.ro` (www redirecționează spre apex), în același proiect, ca să rămână `functions/api/consent` și KV-ul.
- [ ] **Redirectul de domeniu:** se face cu **Bulk Redirects**, nu în `_redirects`, pentru că `_redirects` din Pages nu poate potrivi după host.
  - Pentru fiecare dintre `greenpheonixconcept.com` și `www.greenpheonixconcept.com` creezi o regulă spre `https://ribalta.ro`, cu `301`.
  - Bifezi „Preserve path suffix”, „Preserve query string” și „Include subdomains”.
  - Domeniul vechi rămâne în contul Cloudflare, cu DNS activ, **cel puțin 1 an**.
- [ ] Regulile existente din `public/_redirects` (cele 30 vechi, Lemet, Kokoro) rămân valabile pe ribalta.ro, pentru că sunt relative. Lanțul devine: domeniu vechi → ribalta.ro (301) → regula locală (301). Sunt două salturi doar pentru URL-urile vechi cu redirect, ceea ce e acceptabil. Dacă vrei un singur salt, adaugi aceleași căi și în Bulk Redirects, direct spre țintele finale.

### C3. Servicii externe
- [ ] **Google Search Console:**
  1. adaugă proprietatea de domeniu `ribalta.ro` (verificare prin DNS TXT);
  2. trimite `https://ribalta.ro/sitemap-index.xml`;
  3. în proprietatea veche, **Settings → Change of address** → ribalta.ro;
  4. păstrează proprietatea veche verificată minimum 180 de zile.
- [ ] **GA4** (G-BP0J2SJTP1): actualizează URL-ul fluxului web. Dacă ai filtre de domeniu sau referral exclusions, adaugă ribalta.ro.
- [ ] **Meta Business:** verificarea domeniului ribalta.ro (Pixel 1250834263629342) și domeniul din evenimentele agregate.
- [ ] **TikTok Events Manager** (D64F6T3C77U69UNGKT30): adaugă domeniul.
- [ ] **Microsoft Clarity:** actualizează URL-ul proiectului.
- [ ] **Formspree:** domeniul permis ribalta.ro și email-ul de notificare nou.
- [ ] **Google Business Profile:** site-ul devine `https://ribalta.ro/`.
- [ ] **Alte profiluri:** Facebook, Instagram, TikTok, directoare, semnătura de email.
- [ ] Cal.com, când există: `bookingHref` în `src/paths.ts`.

### C4. După mutare
- [ ] Rulează din nou verificările de mai jos, cu `SITE` nou:
  - `npm run build`;
  - `npm run check:seo`;
  - testul de redirecturi din faza 5, pe domeniul vechi.
- [ ] Urmărește Search Console pe ambele proprietăți 2–4 săptămâni: indexarea pe ribalta.ro crește, iar cea de pe domeniul vechi scade.

---

## D. Rămase deschise (nu blochează lansarea)
- **Cal.com:** `bookingHref` trimite deocamdată la `/contact/#programare`, unde sunt telefonul și WhatsApp.
- **Ciornele:** BLAZ Concept, Soul Reset, „Scor 100 PageSpeed” și cele 3 articole vechi rămân ciornă. Apar doar în preview, doar în RO și sunt `noindex`.
- **BYG:** „Situația de pornire” e ascunsă în producție până o completezi (`src/i18n/ro/pages/caseStudy.ts`).
- **Portretul:** `public/founder.webp` (portret) există, dar nu e folosit. Ramele „[Portret Laurențiu – de adăugat]” apar doar în preview. Decide dacă îl folosim.
- **Pagina `/404`**, accesată direct, răspunde 200. Orice adresă inexistentă răspunde corect cu 404 și pagina „Pagina lipsă”. Pagina e `noindex`, deci nu contează pentru SEO.

---

## Starea din faza 5 (22.12.2026, build local + `wrangler pages dev`)
- **Build și tipuri:** build-ul de producție (106 pagini) și cel de preview (`SHOW_DRAFTS=true`, 112 pagini) trec. `astro check` are 0 erori. Orice meta description de peste 155 de caractere oprește build-ul.
- **url-map:**
  - 152 din 154 de rânduri au fost testate (celelalte 2 nu sunt căi de testat);
  - 101 + 15 URL-uri păstrate sau noi răspund 200;
  - cele 34 de rânduri 301 merg direct la țintă, iar ținta răspunde 200;
  - ciornele răspund 404 în producție.
- **Cele 30 de redirecturi vechi:** 30/30 corecte. **0 lanțuri de redirect.**
- **Fără slash final:** toate cele 104 pagini fără slash ajung la pagină printr-un singur salt (308).
- **`/api/consent`:**
  - acceptarea, retragerea (cookie-urile `_ga`, `_fbp`, `_ttp`, `_clck` șterse) și refuzul scriu fiecare o înregistrare în KV-ul local;
  - un corp invalid primește 400.
- **Sitemap:** 102 URL-uri (34 RO, 34 EN, 34 IT), fără ciorne, fără Lemet și fără paginile de mulțumire. Paritatea cu hreflang e 102/102, 0 linkuri rupte.
- **Lighthouse mobil:** 99/100/100/100 pe Acasă, Prețuri, BYG, articolul Ioana, Acasă EN și Prețuri IT. LCP 1,8–2,1 s, CLS 0.
- **axe + verificările UI** (102 pagini × 375/1440):
  - 0 probleme de accesibilitate;
  - 3 avertismente pentru tabelul cu 4 coloane din articolul Ioana (RO/EN/IT), care derulează orizontal pe telefon, intenționat, într-o zonă accesibilă de la tastatură.
- **Termeni interziși:**
  - 0 pentru `595`, `1,1M`, `#43A047`, Oswald, Space Mono, `250 €`, `150 €`, „Green Phoenix”, „phoenix”;
  - „Lemet” apare doar în adresele sursă ale celor 6 reguli 301 din `_redirects`;
  - „€150” apare doar ca prag AOV în articolul EN despre buget, păstrat intenționat.
