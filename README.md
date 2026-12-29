# Portfolio Website

My personal website, built with React and TypeScript. It shows the projects I've worked on, what I built in each one, and how to reach me.

**Live site:** [stewartsmithjr.github.io](https://stewartsmithjr.github.io)

## What's on the site

- **IT Asset and Ticket Tracker:** a help desk app built with ASP.NET Core, SQL Server and Angular
- **Geek Text Bookstore API:** a team REST API built with Node.js, Express and PostgreSQL
- **Bike_Store:** a team point-of-sale app built with C#, Windows Forms and SQL Server
- **EX:** a 3D multiplayer game built with Unity and C#, with a gameplay clip
- **SDN Routing System:** a Java routing module for the Floodlight controller
- My resume, contact links and a short About Me

## Built with

| Part | Technology |
|---|---|
| Pages | React 19 and TypeScript |
| Build tool | Vite |
| Styling | Plain CSS, with no UI framework |
| Hosting | GitHub Pages |
| Publishing | GitHub Actions |

## How it works

- Each project's title, description, technologies and link are stored in `src/project.ts`. A TypeScript interface makes sure every project has the same fields.
- `src/App.tsx` reads that data and lays out the page.
- Colors and fonts are set once in `src/index.css`, so one change updates the whole site.
- The layout adjusts for phones and desktops.
- Every push to `main` builds the site and publishes it automatically.

## Run it locally

You need a current LTS version of [Node.js](https://nodejs.org).

```bash
git clone https://github.com/stewartsmithjr/stewartsmithjr.github.io.git
cd stewartsmithjr.github.io
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

## Contact

Stewart Smith Jr: [stewartsmithjr@gmail.com](mailto:stewartsmithjr@gmail.com) | [LinkedIn](https://www.linkedin.com/in/stewart-smith-jr/)
