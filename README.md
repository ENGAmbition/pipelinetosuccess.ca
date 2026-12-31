# pipelinetosuccess.ca

The website for Pipeline to Success, a student club at the University of Guelph. It's live at https://www.pipelinetosuccess.ca.

![The site](docs/screenshot.png)

It's built with Next.js, React, TypeScript and three.js, with Prisma and Postgres for the data. The site from before this one is in [pipelinetosuccess-2024](https://github.com/ENGAmbition/pipelinetosuccess-2024).

## Changing what it says

You can do these on GitHub. Open the file, press the pencil, make your change and commit it to `main`. The live site updates a couple minutes later.

- Programs, quotes, roles and their forms: [src/content/home.ts](src/content/home.ts)
- Menu and social links: [src/content/links.ts](src/content/links.ts)
- Headings and the rest of the home page: [src/app/page.tsx](src/app/page.tsx)
- Privacy policy and terms: [src/content/privacy.html](src/content/privacy.html) and [src/content/terms.html](src/content/terms.html)

Announcements don't need any code. Sign in on the site and post them from the dashboard. You can add other people there too. They get a temporary password and pick their own the first time they sign in.

## Run it

You need Node 22, and your own Postgres.

1. Copy `.env.example` to `.env` and fill it in.
2. Start a database. With Docker, this one goes with `postgresql://postgres:postgres@localhost:5432/postgres`:

```bash
docker run --name pipeline-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

3. Install, make the tables and start it:

```bash
npm install
npx prisma migrate deploy
npm run dev
```

It's on http://localhost:3000. `npm run check` runs the types, the linter and the formatter.

## Where things are

- `src/app`: the pages
- `src/content`: the words and links
- `src/components`: the parts the pages use
- `src/scene`: the pipe. `home/plan.ts` is where it goes on the page.
- `src/server`: sign-in and everything that touches the database

## Good to know

- The pipe reads where the text is and goes around it, so you can change the words and it still fits. Look at it on a phone after, though.
- Every action in `src/server` checks who's asking. Do that in new ones too, because hiding a button doesn't stop anybody.
- Superadmins can't be changed or removed on the site, only in the database.
- `main` is the live site and `dev` is for trying things out.
- Vercel builds `main` every time it changes. It needs the variables in `.env.example`, and the Neon integration fills in the database ones. If you change one, redeploy, because the live site keeps the old values until then.

## Contributors

A massive thanks to all of the Engineering Ambition team members who built the first version.

### Lead

- Tristan Simpson @realTristan

### Design team

- Mobeen Qasim @QasMob
- Arpit @magnifiques
- Mahibah Imran @mahiibah

### Software team

- Duaa Imran @duaaimran
- Arpit @magnifiques
- Faiz Mustansar @faizm10
- Sriharish Eswarathas @harishe182
- Kaelem Van Raay @Kaelem-Van-Raay
- Mahibah Imran @mahiibah
- Maya Saltzman @mayasaltzman
- Moulik @Moulik-Budhiraja
