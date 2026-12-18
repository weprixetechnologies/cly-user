const VALID_OG_TYPES = new Set([
    'website',
    'article',
    'book',
    'profile',
    'music.song',
    'music.album',
    'music.playlist',
    'music.radio_station',
    'video.movie',
    'video.episode',
    'video.tv_show',
    'video.other',
]);

export function safeUrl(rawUrl, siteUrl, fallbackUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return fallbackUrl;
    const trimmed = rawUrl.trim();
    if (!trimmed) return fallbackUrl;
    try {
        const parsed = new URL(trimmed, siteUrl);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.toString();
        }
        return fallbackUrl;
    } catch (_) {
        return fallbackUrl;
    }
}

export function normalizeCanonical(canonicalUrl, siteUrl, fallbackUrl) {
    if (!canonicalUrl || typeof canonicalUrl !== 'string') return fallbackUrl;
    const trimmed = canonicalUrl.trim();
    if (!trimmed) return fallbackUrl;
    const match = trimmed.match(/href=["']([^"']+)["']/i);
    const candidate = match ? match[1].trim() : trimmed;
    return safeUrl(candidate, siteUrl, fallbackUrl);
}

function decodeHtmlEntities(str) {
    return str
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>');
}

function normalizeOgType(typeVal) {
    if (!typeVal || typeof typeVal !== 'string') return 'website';
    const normalized = typeVal.trim().toLowerCase();
    return VALID_OG_TYPES.has(normalized) ? normalized : 'website';
}

export function parseOgCode(ogCode, defaults, siteUrl) {
    const og = {
        type: 'website',
        title: defaults.title,
        description: defaults.description,
        url: defaults.url,
        siteName: 'Cursive Letters Ly',
        images: defaults.image ? [{ url: defaults.image }] : undefined,
    };

    if (!ogCode || typeof ogCode !== 'string' || !ogCode.trim()) {
        return og;
    }

    const trimmed = ogCode.trim();

    // Support JSON object format
    if (trimmed.startsWith('{')) {
        try {
            const parsed = JSON.parse(trimmed);
            if (parsed.title) og.title = String(parsed.title);
            if (parsed.description) og.description = String(parsed.description);
            if (parsed.url) og.url = safeUrl(String(parsed.url), siteUrl, defaults.url);
            if (parsed.type) og.type = normalizeOgType(String(parsed.type));
            if (parsed.siteName || parsed.site_name) {
                og.siteName = String(parsed.siteName || parsed.site_name);
            }
            if (parsed.image) {
                const imgUrl = safeUrl(String(parsed.image), siteUrl, defaults.image);
                if (imgUrl) og.images = [{ url: imgUrl }];
            }
            if (Array.isArray(parsed.images) && parsed.images.length > 0) {
                const mapped = parsed.images
                    .map((img) => {
                        const raw = typeof img === 'string' ? img : img?.url;
                        const resolved = safeUrl(raw, siteUrl, null);
                        return resolved ? { url: resolved } : null;
                    })
                    .filter(Boolean);
                if (mapped.length > 0) og.images = mapped;
            }
            return og;
        } catch (_) {
            // Fall through to <meta> tag parser
        }
    }

    // Support <meta property="og:..." content="..."> HTML snippet format
    const metaTagRegex = /<meta\s+[^>]*>/gi;
    const tags = trimmed.match(metaTagRegex) || [];
    for (const tag of tags) {
        const propMatch = tag.match(/(?:property|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const contentMatch = tag.match(/content\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        if (!propMatch || !contentMatch) continue;

        const key = (propMatch[1] || propMatch[2] || propMatch[3] || '').toLowerCase().trim();
        const rawVal = contentMatch[1] ?? contentMatch[2] ?? contentMatch[3] ?? '';
        const val = decodeHtmlEntities(rawVal.trim());
        if (!val) continue;

        if (key === 'og:title') og.title = val;
        else if (key === 'og:description') og.description = val;
        else if (key === 'og:url') og.url = safeUrl(val, siteUrl, defaults.url);
        else if (key === 'og:type') og.type = normalizeOgType(val);
        else if (key === 'og:site_name') og.siteName = val;
        else if (key === 'og:image') {
            const imgUrl = safeUrl(val, siteUrl, defaults.image);
            if (imgUrl) og.images = [{ url: imgUrl }];
        }
    }

    return og;
}

export function parseSchemaMarkup(schemaMarkup) {
    if (!schemaMarkup || typeof schemaMarkup !== 'string') return null;
    let raw = schemaMarkup.trim();
    const scriptMatch = raw.match(/^<script[^>]*>([\s\S]*?)<\/script>$/i);
    if (scriptMatch) raw = scriptMatch[1].trim();
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (_) {
        return null;
    }
}
