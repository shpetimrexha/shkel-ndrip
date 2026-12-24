# Shkel n'Drip

Dyqan rrobash online. Projekt grupor në lëndën Programimi në Ueb nga Ana e Klientit, FIEK, Universiteti i Prishtinës, 2026.

Mentorët: Prof. Ass. Dr. Dhuratë Hyseni, Ass. MSc. Ariana Kadriu

| Anëtari | Roli | Pjesa | Branch |
|---|---|---|---|
| Shpetim Rexha | Team Lead | Ballina, stilet e përbashkëta, `main.js`, review dhe merge | `feature/ballina` |
| Korab Berisha | Anëtar | Shporta dhe forma e porosisë | `feature/shporta` |
| Labinot Selmani | Anëtar | Faqja Produktet në React | `feature/react-produktet` |
| Erita Hasanaj | Anëtare | Produktet, kërkimi dhe filtrat | `feature/produktet` |
| Ersa Avdijaj | Anëtare | Kontakti dhe Rreth nesh | `feature/kontakti`, `feature/rreth-nesh` |

- GitHub Projects: https://github.com/users/shpetimrexha/projects/2
- Pull requests: https://github.com/shpetimrexha/shkel-ndrip/pulls

## Si hapet projekti

**Projekti kryesor:** hapeni folderin në VS Code, klikoni me të djathtën mbi `index.html` dhe zgjidhni **Open with Live Server**. Duhet interneti, sepse jQuery dhe fotot merren online.

**Projekti React:**

```
cd react
npm install
npm run dev
```

Pastaj hapeni adresën që del në terminal, zakonisht `http://localhost:5173/`.

## Struktura

```
├── index.html          Ballina
├── produktet.html      Kërkimi, filtrat, tabela e madhësive
├── shporta.html        Shporta, kodi i zbritjes, porosia, historiku
├── rreth-nesh.html     Dyqani, dërgesa, pyetjet
├── kontakti.html       Forma e kontaktit, orari
├── styles/styles.css   Një CSS i përbashkët
├── scripts/            products.js, main.js dhe një fajll për faqe
├── data/pyetjet.json   Pyetjet që merren me fetch()
├── images/logo.svg     Logoja
└── react/              Faqja Produktet në React + React Bootstrap
```

## Ku realizohet secila kërkesë

| Kërkesa | Ku gjendet |
|---|---|
| Tagje semantike, headings | Të gjitha faqet HTML |
| Forma, tabela, lista, imazhe | `kontakti.html`, `shporta.html`, `produktet.html`, `index.html` |
| title, meta description, alt | `<head>` i çdo faqeje, `scripts/products.js` |
| label, navigim me tastierë | Të gjitha format, linku "Kalo te përmbajtja", `:focus-visible` |
| Një faqe kryesore + 4 funksionale | 5 faqet në folderin kryesor |
| Gradientë, tipografi, box model | `styles.css`, pjesët 1, 3 dhe 4 |
| Flexbox dhe Grid | `#mainNav`, `.product-list`, `.cart-layout` |
| Pseudo-klasa | `:hover`, `:focus`, `:nth-child`, `:last-child` |
| Transition, transform, keyframes | `.product-card`, `.button`, `fade-in` |
| Responsive | `styles.css`, pjesa 11 (1024px, 800px, 520px) |
| Validimi i formave | `scripts/kontakti.js`, `scripts/shporta.js` |
| Arrays, objekte, map, filter, reduce, find | `products.js`, `main.js`, `produktet.js`, `shporta.js` |
| Callback, setTimeout | `showNotice()` te `main.js` |
| Datat | `getDateText()` te `shporta.js`, `isShopOpen()` te `kontakti.js` |
| Stringjet | Kërkimi te `produktet.js`, kodi i zbritjes te `shporta.js` |
| jQuery | `main.js`, `home.js`, `produktet.js`, `shporta.js` |
| Komponentë, props, state | `react/src/App.jsx` dhe `react/src/components/` |
| Local Storage | `cart` te `main.js`, `orders` te `shporta.js`, `messages` te `kontakti.js` |
| UI library | React Bootstrap në folderin `react` |

Kodi i zbritjes për demonstrim: `DRIP10`.

## HTML/CSS/JS kundrejt React

| | Projekti kryesor | React |
|---|---|---|
| Kartela | Tekst HTML i shtuar me `.append()` | Komponenti `ProductCard` me props |
| Filtrimi | Pas çdo ndryshimi lista zbrazet dhe rindërtohet nga ne | Ndryshon state, React e përditëson listën |
| Shporta | Local Storage, ruhet pas rifreskimit | `useState`, zbrazet pas rifreskimit |
| Pamja | CSS i yni | Klasat dhe komponentët e Bootstrap |

## Puna me Git

Askush nuk punon direkt në `main`. Për çdo detyrë:

```
git switch main
git pull origin main
git switch -c feature/emri-i-detyres
# ndryshimet
git status
git add .
git commit -m "Pershkrimi i ndryshimit"
git push -u origin feature/emri-i-detyres
```

Pastaj në GitHub hapet Pull Request (base: `main`). Team Lead e shqyrton te Files changed dhe e bën merge.

Detyrat në GitHub Projects kalojnë nëpër: Todo → In Progress → Review → Done.

## Fotot

Fotot e produkteve janë nga [Unsplash](https://unsplash.com/license), me licencë falas. Logoja është e jona.
