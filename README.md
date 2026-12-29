# A Little World Made For You ♡

A multi-page romantic surprise website built with React + Vite.

## Run it
1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown by Vite (usually http://localhost:5173).

## Add your three photos
Put your photos in `public/photos/` and name them exactly:
- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`

You can use `.png` too, but if you do, update the three image paths in `src/App.jsx`.

## Personalize the messages
Open `src/App.jsx` and edit the text inside the Sorry, Birthday, New Year, and final-message sections. Replace `Your person` with your preferred sign-off.

## Build for deployment
```bash
npm run build
```
The production site will be generated in the `dist` folder. You can deploy this Vite project to Vercel by importing its GitHub repository; the build command is `npm run build` and the output directory is `dist`.
