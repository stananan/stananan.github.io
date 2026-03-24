# stanley ho — portfolio

personal portfolio site for stanley ho, a high school CS student at marin catholic.

## stack

- react 19 + typescript
- vite 8
- tailwind css 4
- framer motion (decrypt text animation, animated grid background)
- react-icons (feather set)

## sections

- **home** — hero with name, tagline, and contact links
- **projects** — card grid of personal/club projects
- **hackathons** — list of hackathon entries with awards and descriptions
- **about** — skills, education, interests

## dev

```bash
npm install
npm run dev       # local dev server
npm run build     # production build
npx tsc --noEmit  # type check
```

## content

all portfolio content lives in `src/data.ts` — edit that file to update projects, hackathons, skills, etc.
