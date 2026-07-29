# Developer Portfolio

A modern, high-performance developer portfolio built with Next.js, React, and Prisma. The portfolio features a sleek, animated user interface to showcase featured work, services, client testimonials, and an integrated contact system.

## 🚀 Key Features

- **Modern Tech Stack**: Built using Next.js (App Router), React, and TypeScript.
- **Database Integration**: Connects seamlessly with PostgreSQL using Prisma ORM.
- **Engaging UI/UX**: Animations powered by Framer Motion, with responsive styling and masonry layouts for the project gallery.
- **Accessibility & Performance**: Designed with Lighthouse best practices and WCAG accessibility standards in mind.
- **Dynamic Projects Showcase**: Toggle between visually striking 'Reel' and 'Grid' views to explore featured work.

## 🛠️ Built With

- [Next.js](https://nextjs.org/) (v16)
- [React](https://react.dev/) 
- [Prisma ORM](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## 🏎️ Getting Started

First, install the dependencies:

```bash
npm install
```

Set up your `.env` file with your database connection details:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
```

Generate the Prisma client:

```bash
npx prisma generate
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `app/`: Next.js App Router root containing the main application pages and layouts.
- `components/`: Modular, reusable React components including `HeroSection`, `Mission`, `Portfolio`, `Services`, and more.
- `prisma/`: Prisma schema and database configuration files.
- `public/`: Static assets, images, and fonts.

## 🌐 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

### Vercel Deployment Checklist
1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project into Vercel.
3. In the Vercel project settings, add the `DATABASE_URL` environment variable (e.g., from Vercel Postgres, Supabase, Neon).
4. Vercel will automatically run `npm install` and the `postinstall` script (`prisma generate`) before building the Next.js app.
5. Click **Deploy**.

For more info, check the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).
