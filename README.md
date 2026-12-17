# The Blog
 
A full-stack blogging platform where people sign up, write rich-text posts, and comment on each other's writing. Every writer gets a tarot card as their avatar.
 
**Live demo:** [Medieval Blog Frontend](https://medieval-blog.netlify.app)
**API:** [Medieval Blog Backend](https://react-blog-yzqd.onrender.com)
 
> **Just looking?** Click **Continue as guest** on the landing page to explore without signing up.
 
![Home feed](packages/react-user/public/app-screenshots/react-blog-1.png)
![Home feed](packages/react-user/public/app-screenshots/react-blog-3.png)
 
## Features
 
- **Accounts:** sign up and log in with email and password. Passwords are hashed with bcrypt, and sessions use JSON Web Tokens that expire after 3 hours.
- **Guest mode:** a one-click guest login, so visitors can try the app without making an account.
- **Rich-text posts:** write posts with headings, lists, links and code blocks in a TinyMCE editor.
- **Comments:** comment on any post, and delete your own comments.
- **Profiles:** see your own posts on your profile, and browse other writers' profiles.
- **Safe HTML:** post content is sanitised twice, with `sanitize-html` on the server before saving and DOMPurify in the browser before rendering, so a post can't inject scripts.
- **Validation:** sign-up and login input is validated on the server with express-validator.
- **Responsive:** built mobile-first with Tailwind CSS.
 
## Tech stack
 
| Layer | Tools |
|---|---|
| Frontend | React 19, React Router, Tailwind CSS, Vite, TinyMCE |
| Back-end | Node.js, Express 5, JSON Web Tokens, bcrypt |
| Database | PostgreSQL on [Neon](https://neon.tech), with the Prisma ORM |
| Hosting | Frontend and back-end deployed as separate services |
 
## Project structure
 
This is an npm **workspaces monorepo**: one repository holding two packages that are developed together but deployed separately.
 
```
├── packages/
│   ├── back-end/              # Express REST API
│   │   ├── controllers/       # Request handling for accounts and posts
│   │   ├── routes/            # URL routes
│   │   ├── middlewares/       # Input validation
│   │   ├── utilities/         # Prisma queries, JWT helpers
│   │   └── prisma/            # Database schema and migrations
│   └── react-user/            # React frontend
│       └── src/
│           ├── Pages/         # One component per route
│           ├── Components/    # Shared UI (navbar, posts, comments, editor)
│           └── Utility/       # API calls and helpers
└── package.json               # Workspace root
```
 
## Running it locally
 
**You'll need:** Node.js 20 or later, and a PostgreSQL database (a free Neon database works).
 
1. **Install everything** from the repo root. Workspaces install both packages at once:
   ```
   npm install
   ```
 
2. **Configure the back-end.** Create `packages/back-end/.env`:
   ```
   DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
   JWT_ACCESS_TOKEN=any-long-random-string
   PORT=3001
   ```
 
3. **Set up the database.** From `packages/back-end`, apply the migrations and generate the Prisma client:
   ```
   npx prisma migrate deploy
   npm run build
   ```
 
4. **Configure the frontend.** Create `packages/react-user/.env.development`:
   ```
   VITE_API_URL=http://localhost:3001
   ```
 
5. **Start both**, each in its own terminal:
   ```
   cd packages/back-end && npm start
   cd packages/react-user && npm run dev
   ```
   Then open the URL that Vite prints.
 
**Guest mode locally:** the guest login signs in as a specific account, so create a user with the guest email through the sign-up page first.
 
## Deployment
 
The frontend and back-end are deployed as **two separate services**, the setup most production teams use:
 
- **Back-end:** runs as a long-lived Node server. The host's root directory is set to `packages/back-end`, its build step runs `prisma generate` (the generated client isn't committed), and `DATABASE_URL` and `JWT_ACCESS_TOKEN` are set as environment variables. The host provides `PORT` itself.
- **Frontend:** built with `vite build` and served as static files. `VITE_API_URL` is set to the back-end's URL in the host's settings. Vite bakes it into the bundle at build time, which is why it must be a public value and never a secret.
- **Database:** Neon's PostgreSQL. The schema is created from the committed Prisma migrations with `prisma migrate deploy`.
 
## What I'd improve next
 
- Move authentication to a single approach (currently a mix of headers and cookies).
- Return proper `401` responses for unauthenticated requests.
- Restrict CORS to the frontend's domain.
- Add confirmation dialogs before deleting posts.
- Add automated tests for the API.
 
## Author
 
Built by Nour as part of [The Odin Project](https://www.theodinproject.com/) full-stack JavaScript course.
