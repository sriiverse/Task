# Sudhanshu Sinha — Developer Portfolio

A static personal portfolio for Sudhanshu Sinha, a B.Tech CSE graduate and Python / full-stack developer. The site is built with HTML5, CSS3, and vanilla JavaScript only. There is no backend and no build step.

## Local preview

Open the project folder and serve `index.html`.

**Option 1 — open the file**

Double-click `index.html`, or drag it into a browser. Some browsers restrict local file behavior; a local server is more reliable.

**Option 2 — VS Code / Cursor Live Server**

Open the folder, right-click `index.html`, and choose “Open with Live Server”.

**Option 3 — Python**

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

**Option 4 — Node (if installed)**

```bash
npx serve .
```

## Project structure

```
/
├── index.html
├── styles.css
├── script.js
├── README.md
├── .gitignore
└── assets/
    └── favicon.svg
```

## Deployment

The site is a static folder with `index.html` as the entry point. Deploy the repository root.

### Netlify

1. Push this folder to GitHub.
2. In Netlify, add a new site from Git.
3. Leave the build command empty.
4. Set the publish directory to `/` (site root).
5. Deploy.

Drag-and-drop the project folder onto [Netlify Drop](https://app.netlify.com/drop) also works.

### Vercel

1. Import the GitHub repository in Vercel.
2. Framework preset: Other.
3. Leave the build command empty.
4. Set the output directory to `.` or leave it as the root.
5. Deploy.

### GitHub Pages

1. Push the repository to GitHub.
2. Settings → Pages → Deploy from a branch.
3. Choose `main` and `/` (root).
4. Save, then wait for the Pages URL.

After the live URL exists, add a canonical tag in `index.html` (the placeholder comment is already there).

## Notes

- The contact form validates in the browser and does **not** send data to a server.
- To continue a conversation, use [email](mailto:sudhanshutheking183@gmail.com), [GitHub](https://github.com/sriiverse), or [LinkedIn](https://www.linkedin.com/in/sudhanshu-sinha-4619a429a/).
- QueryForge AI source: [AI-SQL-Optimizer](https://github.com/sriiverse/AI-SQL-Optimizer).
