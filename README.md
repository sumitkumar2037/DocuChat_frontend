# DocuChat Frontend

DocuChat is a React + Vite frontend for chatting with your uploaded documents. It lets users upload a file, waits for backend processing, and then provides an interactive AI chat experience with markdown-rendered responses.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-Personal%20%26%20Educational-lightgrey)

## Preview

![DocuChat Home UI](docs/images/docuchat-home.png)

## Features

- Document upload with processing status polling
- Chat interface for document-aware Q&A
- Markdown and GitHub Flavored Markdown rendering for AI responses
- Session token handling with graceful expiry flow
- Privacy-first UX messaging (temporary session and inactivity cleanup)
- Responsive dark-themed UI built with Tailwind CSS

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- lucide-react (icons)
- react-markdown + remark-gfm
- react-hot-toast

## Project Structure

```text
src/
  components/
    FeatureCard.jsx
    FileUpload.jsx
    Header.jsx
    MessageFeedback.jsx
  pages/
    Home.jsx
    Chat.jsx
  App.jsx
  main.jsx
  index.css
```

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd docuchat-react
npm install
```

### 2. Configure environment variables

Create or update `.env` in the project root:

```env
VITE_PUBLIC_API_URL=http://localhost:8000
```

Optional (already present in your project):

```env
VITE_LOCAL_API_URL=http://localhost:8000
```

### 3. Run development server

```bash
npm run dev
```

The app will be available at the Vite local URL (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` - Start local development server
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally

## Deployment

### Deploy on Vercel

1. Import this repository in Vercel.
2. Set framework preset to `Vite` (usually auto-detected).
3. Add environment variable:
   - `VITE_PUBLIC_API_URL=https://your-backend-domain.com`
4. Use build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

### Deploy on Netlify

1. Import this repository in Netlify.
2. Add environment variable:
   - `VITE_PUBLIC_API_URL=https://your-backend-domain.com`
3. Use build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

## How It Works

1. User uploads a document from the home screen.
2. Frontend sends file to `POST /upload`.
3. Frontend polls `GET /status` until processing is completed.
4. User asks a question.
5. Frontend sends query to `POST /chat` and renders AI response.
6. If the session expires (`401`), user is redirected back to home.

## API Contract (Expected)

The frontend currently expects these backend endpoints:

- `POST /upload` -> returns `token` and document/session identifier
- `GET /status` -> returns processing status (e.g. `completed`, `failed`)
- `POST /chat` -> returns `ai_message`
- `POST /logout` -> clears backend session

## Notes

- Ensure your backend allows CORS for the frontend origin.
- Keep `VITE_PUBLIC_API_URL` aligned with your deployed backend URL.
- This repository currently focuses on frontend behavior and UI flow.

## License

This project is available for personal and educational use. 
