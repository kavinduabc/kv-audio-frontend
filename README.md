# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Deployment environment

Set `VITE_BACKEND_URL` in the Vercel project to the deployed backend URL. Image uploads can use the backend when Supabase is not configured.

To use Supabase Storage for image uploads, also set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel using the project's Supabase API settings, then redeploy the frontend.

The backend allows the local Vite origin and the production Vercel origin by default. Set `CORS_ORIGINS` on the backend to a comma-separated list of any additional frontend origins, then redeploy the backend.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
