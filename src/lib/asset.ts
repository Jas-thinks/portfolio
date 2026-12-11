// Public-directory URLs must respect Vite's base path (GitHub Pages serves this at /portfolio/).
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
