# Lorence and Nic

A flipbook love letter for a first monthsary.

## Folders
```
lorence-and-nic/
├── src/            the website (edit these)
│   ├── index.html
│   ├── css/style.css
│   ├── js/book.js, music.js
│   └── images/
├── scripts/build.js
├── server.js
├── package.json
├── .env.example
└── .gitignore
```

## Commands
| Setting | Value |
|---|---|
| Build command | `npm install && npm run build` |
| Start command | `npm start` |
| Publish directory (static hosting only) | `dist` |

## Variables
| Name | Needed? | Notes |
|---|---|---|
| `PORT` | No | Hosts set it automatically. Default is 3000. |
| `NODE_VERSION` | Optional | Set to `22` if your host asks. |

No API keys or passwords are needed.

## Run on your computer
Install Node.js 18 or newer, then:
```
npm run build
npm start
```
Open http://localhost:3000

## Upload to GitHub
1. Create a new repository. Choose **Private**, because it contains personal photos and a letter.
2. Unzip the folder, then upload everything **inside** it (keep the folders), so `package.json` is at the top level.

## Deploy
- **Render (Web Service):** connect the repo, runtime Node, and use the build and start commands above.
- **Render Static Site, Netlify or Vercel:** build command `npm run build`, publish directory `dist`. No start command.

Note: a deployed site is public to anyone with the link, even if the repository is private.
