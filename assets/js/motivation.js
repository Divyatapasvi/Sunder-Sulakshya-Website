// Motivation videos are loaded independently of the existing live/classes integration.
(() => {
    const grid = document.getElementById('motivation-grid');
    const status = document.getElementById('motivation-status');
    const more = document.getElementById('motivation-more');
    if (!grid || !status || !more) return;
    let nextPageToken = '', busy = false;
    const seen = new Set();
    async function load() {
        if (busy) return;
        busy = true; more.disabled = true; status.textContent = 'Loading motivation videos…';
        try {
            const response = await fetch('/api/youtube-shorts' + (nextPageToken ? '?pageToken=' + encodeURIComponent(nextPageToken) : ''), { signal: AbortSignal.timeout(30000) });
            if (!response.ok) throw new Error('unavailable');
            const data = await response.json();
            if (!Array.isArray(data.videos)) throw new Error('invalid response');
            for (const video of data.videos) {
                if (!/^[\w-]{11}$/.test(video.id) || seen.has(video.id)) continue;
                seen.add(video.id);
                const card = document.createElement('article'); card.className = 'special-video-card';
                const link = document.createElement('a'); link.className = 'special-video-frame motivation-frame';
                link.href = 'https://www.youtube.com/watch?v=' + video.id; link.target = '_blank'; link.rel = 'noopener noreferrer';
                link.setAttribute('aria-label', 'Watch: ' + video.title);
                const img = document.createElement('img'); img.src = 'https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg';
                img.alt = 'Thumbnail for ' + video.title; img.loading = 'lazy'; img.decoding = 'async'; img.width = 480; img.height = 360;
                const play = document.createElement('span'); play.className = 'special-video-play'; play.setAttribute('aria-hidden', 'true'); play.textContent = '▶';
                link.append(img, play);
                const heading = document.createElement('h3'); const titleLink = link.cloneNode(false); titleLink.className = ''; titleLink.textContent = video.title;
                heading.append(titleLink); card.append(link, heading); grid.append(card);
            }
            nextPageToken = data.nextPageToken || '';
            more.hidden = !nextPageToken; more.textContent = 'Load more videos';
            status.textContent = seen.size ? `${seen.size} videos loaded.` : nextPageToken ? 'No short videos in this batch. Load more to check older uploads.' : 'No motivation videos are available yet.';
        } catch (_) {
            status.textContent = 'Videos are currently unavailable here. You can watch them on our YouTube channel.';
            more.hidden = false; more.textContent = 'Try again';
        } finally { busy = false; more.disabled = false; }
    }
    more.addEventListener('click', load);
    load();
})();
