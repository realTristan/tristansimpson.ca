# tristansimpson.ca

My portfolio: work experience, projects, and a chat that answers questions about them.

![The home page](.github/home.webp)

![A YNCU project, opened to show what it does](.github/experience.webp)

<p>
  <img src=".github/phone-home.webp" width="260" alt="The home page on a phone">
  <img src=".github/phone-experience.webp" width="260" alt="The YNCU page on a phone">
</p>

## Setup

You need Node.js 22 or newer.

```bash
git clone https://github.com/realTristan/tristansimpson.ca.git
cd tristansimpson.ca
npm install
npm run dev
```

Then open http://localhost:3000.

Only the "Ask me" chat needs configuration. Copy `.env.example` to `.env` and add a [Gemini API key](https://aistudio.google.com/apikey).

## Commands

| Command             | What it does                               |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Starts the site and reloads it as you edit |
| `npm run build`     | Builds the production site                 |
| `npm start`         | Serves the production build                |
| `npm run lint`      | Checks the code style and catches mistakes |
| `npm run typecheck` | Checks the types                           |
| `npm run format`    | Formats every file                         |

## Where things are

- `src/app`: one folder per page. Work term reports are in `workterms`
- `src/components/experience`: the write-up of each project at YNCU and Guelph
- `src/components/ui`: the accordion, scroll area and tooltip. A button that's only an icon always has a tooltip
- `src/components/particles`: the background dots, drawn with plain WebGL
- `src/components/threejs`: the 3D scenes behind the project pages
- `src/components/chat`, `src/server`, `src/lib`: the "Ask me" chat
- `src/lib/persona.ts`: what the chat knows about me

Built with Next.js, TypeScript, Tailwind CSS, Three.js, Rapier, Framer Motion and tRPC, and hosted on Vercel.

## License

MIT License

Copyright (c) 2024 Tristan Simpson

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
