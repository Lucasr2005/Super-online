export const cachePublic = (req, res, next) => {
    if (req.method === 'GET') {
        res.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
        res.set('Vercel-CDN-Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    }
    next();
};