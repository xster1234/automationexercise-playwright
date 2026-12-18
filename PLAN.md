# Plan: Testautomatisering for automationexercise.com

> **Til Claude i ny samtale:** Les denne filen først. Den beskriver mål, prinsipper,
> struktur og hvor langt vi har kommet. Planen er **godkjent** (2026-12-17).
> Fortsett med neste steg som ikke er ferdig, og vent på godkjenning etter hvert steg.

## Mål

Lage et testautomatiseringsprosjekt for https://automationexercise.com/ med
automatiserte tester for både **UI** og **API**.

- Playwright Test
- TypeScript
- VS Code
- Koden versjonshåndteres på GitHub

## Om brukeren

Brukeren har QA- og testerfaring, men er ikke spesielt sterk på programmering.
Claude skal fungere som en erfaren testautomatiseringsutvikler og veileder,
og forklare kode og valg på en enkel måte, på norsk.

## Prinsipper

1. Bruk Playwright Test.
2. Legg UI-tester og API-tester i hver sin mappe.
3. Bruk Page Object Model for UI-testene.
4. Bruk gode assertions og tydelige testbeskrivelser.
5. Følg anbefalte prinsipper for vedlikeholdbar testautomatisering.
6. Unngå unødvendig komplisert kode.
7. Forklar koden og de tekniske valgene på en enkel måte.
8. Lag få tester om gangen. Prosjektet bygges og verifiseres steg for steg.
9. Kjør testene etter hver større endring.
10. Ikke endre eksisterende kode uten å forklare hvorfor.

## Analyse av nettsiden

| Del | Innhold | Hvordan vi tester |
|---|---|---|
| UI | Innlogging, registrering, produkter, søk, handlekurv, kasse, kontaktskjema | Playwright styrer en ekte nettleser |
| API | 14 dokumenterte endepunkter (se `/api_list`): produktliste, søk, opprett/slett bruker m.m. | Playwrights `request`, uten nettleser |

Tre ting å ta hensyn til:

1. **API-et svarer med HTTP 200 også når noe går galt.** Den egentlige statusen
   ligger i feltet `responseCode` i svaret, for eksempel
   `{"responseCode": 200, "products": [...]}`. Testene må sjekke begge.
2. **Siden har reklame og et vindu for samtykke til informasjonskapsler (cookies).**
   Dette kan gjøre UI-tester ustabile og bør håndteres på ett sted.
3. **Siden deles av mange brukere.** Hver test lager sine egne data
   (f.eks. unik e-post) og rydder opp etter seg (sletter brukeren).

## Foreslått prosjektstruktur

```
automationexercise-playwright/
├── tests/
│   ├── ui/                      ← UI-tester (bruker Page Objects)
│   │   └── home.spec.ts
│   ├── api/                     ← API-tester (ingen nettleser)
│   │   └── products.spec.ts
│   └── e2e/                     ← hele kundereiser på tvers av sider
│       └── checkout.spec.ts
├── pages/                       ← Page Object Model
│   ├── BasePage.ts              ← felles ting (meny, cookie-vindu)
│   └── HomePage.ts
├── test-data/                   ← testdata og hjelpefunksjoner
│   └── users.ts
├── playwright.config.ts         ← felles innstillinger (URL, nettlesere, rapport)
├── tsconfig.json
├── package.json                 ← avhengigheter og npm-scripts
├── .gitignore
├── .github/workflows/
│   └── playwright.yml           ← kjører testene på GitHub (senere steg)
├── PLAN.md                      ← denne filen
└── README.md
```

Begrunnelse:

- **`tests/ui` og `tests/api` hver for seg.** I `playwright.config.ts` lages to
  prosjekter (`ui` og `api`), slik at de kan kjøres hver for seg med
  `npm run test:ui` og `npm run test:api`.
- **`pages/` utenfor `tests/`.** Page Objects er ikke tester, men beskriver hvordan
  man bruker en side. Testen sier *hva* som skal skje, Page Object *hvordan*.
- **Ingen ekstra rammeverk.** Bare det Playwright Test har innebygd.
- **`baseURL` i konfigurasjonen**, slik at testene kan bruke `page.goto('/')`.

## Tekniske valg

| Valg | Begrunnelse |
|---|---|
| Finn elementer med `getByRole`, `getByText` og `data-qa` | Anbefalt av Playwright, og mer robust enn CSS/XPath |
| Web-first assertions (`await expect(locator).toBeVisible()`) | Venter automatisk, så vi trenger aldri `waitForTimeout` |
| Testnavn beskriver forventet oppførsel | Rapporten kan leses som en spesifikasjon |
| Uavhengige tester | Kan kjøres i hvilken som helst rekkefølge og samtidig |
| Trace og skjermbilde bare ved feil | God feilsøking uten store rapporter |
| HTML-rapport | Åpnes med `npx playwright show-report` |

## Plan i små steg

Etter hvert steg kjøres testene, resultatet vises, og vi venter på godkjenning.

| Steg | Innhold | Tester |
|---|---|---|
| 1 | Prosjektoppsett: npm, Playwright, TypeScript, konfigurasjon, `.gitignore`, README, første commit og publisering til GitHub | 0 |
| 2 | Første API-test: `GET /api/productsList` returnerer en produktliste | 1 |
| 3 | Første UI-test med Page Object: forsiden lastes (`BasePage` og `HomePage`) | 1 |
| 4 | Flere API-tester (søk etter produkt, feil HTTP-metode) | 2–3 |
| 5 | UI-flyt: registrere bruker og logge inn (`LoginPage`), med opprydding via API | 1–2 |
| 6 | GitHub Actions, slik at testene kjøres automatisk ved hver push | – |
| 7+ | Handlekurv, produktsøk, kontaktskjema m.m. | etter avtale |

## Status og åpne punkter (oppdatert 2026-12-18)

- [x] **Planen er godkjent** (2026-12-17)
- [x] Node.js oppdatert: maskinen har nå v26.15.0 (LTS) og npm 11.21.3
- [x] Prosjektmappen er opprettet: `/Users/pocketvalley/automationexercise-playwright`
- [x] Mappen er åpnet i VS Code
- [x] Git-navn og e-post er satt (GitHubs noreply-adresse)
- [x] Steg 1: prosjektoppsett ferdig og første commit laget
- [x] Steg 2: første API-test (`tests/api/products.spec.ts`) består, og er sjekket at den kan feile
- [x] Steg 3: første UI-test (`tests/ui/home.spec.ts`) med `BasePage`/`HomePage`.
      Cookie-vinduet håndteres med `page.addLocatorHandler` i `BasePage.open()`;
      bevist at klikk blokkeres uten den og virker med den.
- [x] Snarveier lagt til: `npm run test:headed` og `npm run test:watch` (UI Mode)
- [x] Steg 4: tre nye API-tester (feil metode, søk, søk uten søkeord). Søket treffer
      både produktnavn og kategori, så testen godtar treff i begge.
- [x] Steg 5: registrering (hele skjemaet i UI) og innlogging (bruker lages via API),
      med `LoginPage`, `SignupPage`, `test-data/users.ts` og `test-data/accountApi.ts`.
      Brukeren slettes via API i `afterEach`. `testIdAttribute: 'data-qa'` i konfigurasjonen.
- [x] Nettsiden svarer av og til «queue full» (overbelastet). Valgt av brukeren:
      `retries: 1` lokalt (2 på CI) og `workers: 2`. Skyldes feil siden, vises testen som «flaky».
- [x] Steg 6: GitHub Actions (`.github/workflows/playwright.yml`) lagt til, med statusmerke i README.
      Kjører ved push og pull request til main, og kan startes manuelt. HTML-rapporten lastes opp.
      Første kjøring på GitHub var grønn (2026-12-18).
- [x] Steg 7: handlekurv (`tests/ui/cart.spec.ts`) med `ProductsPage`, `ProductDetailsPage`, `CartPage`
      og `test-data/products.ts`. Produkter finnes via ID, ikke navn: Google-reklame legger av og til
      inn lenker i produktnavnene. `BasePage.open()` er omdøpt til `goto()` (TypeScript tillot ikke
      at `ProductDetailsPage.open(productId)` hadde andre parametre enn basisklassen).
- [x] CI-kjøring feilet 2026-12-18: Cloudflare blokkerte GitHubs servere (alle svar HTTP 403,
      tom side i nettleseren). Ikke en feil i koden. Valgt av brukeren: arbeidsflyten sjekker først
      om siden svarer 403; i så fall hoppes testene over med en advarsel. Andre svar kjører testene.
- [x] `npm run test:show`: UI-testene i synlig nettleser, én om gangen, med 500 ms pause før hver
      handling (`SLOW_MO`, som også hever tidsgrensen per test til 2 minutter).
      Observert: Google-reklame (overlegg over hele siden) gjør noen tester ustabile, oftere når de går sakte.
- [x] Reklame blokkeres i `BasePage.goto()` med `page.route` (Googles annonsedomener). Det samme
      Google-skriptet laster også cookie-vinduet, så det dukker ikke lenger opp; `addLocatorHandler`
      står igjen som sikkerhetsnett. Etterpå: 0 feil fra reklame; gjenværende feil er «queue full».
- [x] CI feilet igjen 2026-12-18: Cloudflare viste en robotsjekk («One moment, please…») med HTTP 200,
      så 403-sjekken slapp den gjennom. Sjekken ser nå på innholdet: testene kjøres bare hvis
      `/api/productsList` svarer med JSON som inneholder `responseCode`.
- [x] Steg 8: negative UI-tester i `tests/ui/account.spec.ts`: innlogging med feil passord, og registrering
      med e-post som allerede finnes. Feilmeldingene har verken `data-qa` eller rolle, så `LoginPage` finner
      dem som det røde `<p>`-elementet i hvert skjema (`loginError`, `signupError`). Bevist at testene kan feile.
- [x] Steg 9: første E2E-test (`tests/e2e/checkout.spec.ts`): innlogget kunde kjøper to produkter, kassen viser
      riktig adresse og totalbeløp, betaling gir «Order Placed!», og handlekurven er tom etterpå.
      Egen mappe `tests/e2e` og eget prosjekt `e2e` (tidsgrense 60 s), `npm run test:e2e`.
      `test:headed` og `test:show` kjører nå både UI og E2E. Nye Page Objects: `CheckoutPage`, `PaymentPage`;
      `CartPage.proceedToCheckout()`; `test-data/payment.ts` (testkort). Stegene er delt opp med `test.step`.
- [ ] Steg 10+: velges sammen med brukeren (foreslått: E2E gjest registrerer seg i kassen, last ned faktura,
      API-tester for `verifyLogin`, produktsøk i UI, kontaktskjema m.m.)
- [x] Publisert til GitHub: https://github.com/xster1234/automationexercise-playwright
      Push gjøres fra VS Code (Source Control → Sync/Push), fordi terminalen ikke er logget inn på GitHub.
- [x] Nettlesere: bare Chromium foreløpig (godkjent)
- [x] Språk: engelske testnavn og kommentarer i koden, forklaringer på norsk i chatten (godkjent)

Merk: Det gamle prosjektet i `/Users/pocketvalley/Playwright` skal ikke røres.
