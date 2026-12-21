// Prefix internal links with the configured base path (needed when hosting under a sub-path).
export const url = (href: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + href;
