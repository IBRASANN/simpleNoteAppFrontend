# Notes App Frontend

This is a React interface for the notes application, styled with Bootstrap and using React Router for navigation. The frontend has two pages: a centered registration/sign-in page and a notes page featuring a professional rich-text editor (React Quill). It communicates with the Spring Boot backend running on `http://localhost:8080`.

## Available scripts

From the `frontend` directory run:

```bash
npm install       # install dependencies
npm start         # start development server on http://localhost:3000
npm run build     # build production assets (output in frontend/build)
```

The `package.json` includes a proxy to the backend so that API calls to `/api/...` are forwarded to the Spring Boot server.

Make sure the backend is running before interacting with the UI.  CORS is enabled in the backend to allow requests from `http://localhost:3000`.
