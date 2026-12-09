// Vercel server function. API credentials never reach the browser.
let channelCache;
async function youtube(resource, params, key) {
    const url = new URL(`https://www.googleapis.com/youtube/v3/${resource}`);
    Object.entries({ ...params, key }).forEach(([name, value]) => url.searchParams.set(name, value));
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('YouTube request failed');
    return response.json();
}
function durationSeconds(value) {
    const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(value || '');
    return match ? Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0) : Infinity;
}
module.exports = async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'Method not allowed' }); }
    const key = process.env.YOUTUBE_API_KEY;
    if (!key) return res.status(503).json({ error: 'not_configured' });
    try {
        const channel = process.env.YOUTUBE_CHANNEL_ID || '@sulakshyamatimataji';
        if (!channelCache || channelCache.channel !== channel || channelCache.expires < Date.now()) {
            const result = await youtube('channels', { part: 'contentDetails', ...(channel.startsWith('@') ? { forHandle: channel } : { id: channel }) }, key);
            const uploads = result.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
            if (!uploads) throw new Error('Channel not found');
            channelCache = { channel, uploads, expires: Date.now() + 3600000 };
        }
        const videos = [];
        const seen = new Set();
        let pageToken = '', pages = 0;
        // Uploads are newest first. Continue past long videos to fill ten slots.
        do {
            const uploads = await youtube('playlistItems', { part: 'contentDetails', playlistId: channelCache.uploads, maxResults: '50', ...(pageToken ? { pageToken } : {}) }, key);
            const ids = (uploads.items || []).map(item => item.contentDetails?.videoId).filter(Boolean);
            const details = ids.length ? await youtube('videos', { part: 'snippet,contentDetails,liveStreamingDetails,status', id: ids.join(',') }, key) : { items: [] };
            const byId = new Map((details.items || []).map(video => [video.id, video]));
            for (const id of ids) {
                const video = byId.get(id);
                if (!video || seen.has(id)) continue;
                seen.add(id);
                const seconds = durationSeconds(video.contentDetails?.duration);
                if (seconds > 0 && seconds <= 180 && !video.liveStreamingDetails && video.status?.privacyStatus === 'public') {
                    videos.push({ id, title: video.snippet.title, thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });
                    if (videos.length === 10) break;
                }
            }
            pageToken = uploads.nextPageToken || '';
            pages++;
        } while (videos.length < 10 && pageToken && pages < 10);
        res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
        return res.status(200).json({ videos, scanLimited: videos.length < 10 && !!pageToken, filter: 'duration_up_to_180_seconds' });
    } catch (_) {
        return res.status(502).json({ error: 'YouTube temporarily unavailable' });
    }
};
