// Classes page behavior. Loaded after the page markup.

function openFlipbook(pdfUrl, title) {
    const overlay = document.getElementById('pdf-modal-overlay');
    const iframe = document.getElementById('pdf-modal-iframe');
    const titleEl = document.getElementById('pdf-modal-title');
    const dlEl = document.getElementById('pdf-modal-dl');

    if (!overlay || !iframe) return;
    iframe.src = pdfUrl;
    if (titleEl) titleEl.textContent = title;
    if (dlEl) dlEl.href = pdfUrl;
    overlay.classList.add('open');
    document.body.classList.add('drawer-open');
}

function closePdfModal() {
    const overlay = document.getElementById('pdf-modal-overlay');
    const iframe = document.getElementById('pdf-modal-iframe');

    if (!overlay) return;
    overlay.classList.remove('open');
    if (iframe) iframe.src = '';
    document.body.classList.remove('drawer-open');
}

document.getElementById('pdf-modal-overlay')?.addEventListener('click', function (e) {
    if (e.target === this) closePdfModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('pdf-modal-overlay')?.classList.contains('open')) {
        closePdfModal();
    }
});

;

const pageSiteData = {
    navigation: [
        { id: "home", label: "Home", url: "/", isActive: false },
        { id: "jeevan-parichay", label: "Jeevan Parichay", url: "/#life-journey-timeline", isActive: false },
        { id: "classes-pravachan", label: "Classes & Pravachan", url: "/classes-and-pravachan/", isActive: true },
        { id: "social-media", label: "Social Media", url: "/social-media/", isActive: false }
    ],
    socialLinks: [
        { icon: "fa-whatsapp", url: "https://chat.whatsapp.com/HQfI0VhnyRm3na3HIuAePK", class: "whatsapp", label: "WhatsApp" },
        { icon: "fa-instagram", url: "https://www.instagram.com/sunder_sulakshya?igsh=MzVjN2I2dndkdHZ6", class: "instagram", label: "Instagram" },
        { icon: "fa-youtube", url: "https://www.youtube.com/@sulakshyamatimataji", class: "youtube", label: "YouTube" },
        { icon: "fa-facebook-f", url: "https://www.facebook.com/share/1EFL8fjfsD/", class: "facebook", label: "Facebook" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.anim-reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-revealed'));
    }

    const navContainer = document.getElementById('dynamic-nav');
    if (navContainer && !navContainer.querySelector('.nav-link')) {
        pageSiteData.navigation.forEach(nav => {
            const a = document.createElement('a');
            a.href = nav.url;
            a.className = `nav-link ${nav.isActive ? 'active' : ''}`;
            a.dataset.page = nav.id;
            a.innerHTML = `<b>${nav.label}</b>`;
            navContainer.appendChild(a);
        });
    }

    const socialContainer = document.getElementById('dynamic-socials');
    if (socialContainer) {
        pageSiteData.socialLinks.forEach(social => {
            const a = document.createElement('a');
            a.href = social.url;
            if (social.url !== '#') {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
            a.setAttribute('aria-label', social.label || social.class);
            a.className = `neu-social-btn ${social.class}`;
            a.innerHTML = `<i class="fa-brands ${social.icon}" aria-hidden="true"></i>`;
            socialContainer.appendChild(a);
        });
    }

    const navbar = document.querySelector('.site-navbar');
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const closeBtn = document.querySelector('.close-btn');
    const navLinksContainer = document.querySelector('.navbar-links');
    const navOverlay = document.querySelector('.nav-overlay');

    const updateNavbar = () => {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('visible');
        } else {
            navbar.classList.remove('visible');
        }
    };
    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });

    const setDrawerState = (open) => {
        if (!navLinksContainer || !navOverlay) return;
        navLinksContainer.classList.toggle('active', open);
        hamburgerBtn?.setAttribute('aria-expanded', String(open));
        navOverlay.classList.toggle('active', open);
        document.body.classList.toggle('drawer-open', open);
    };

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', () => setDrawerState(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawerState(false));
    if (navOverlay) navOverlay.addEventListener('click', () => setDrawerState(false));

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setDrawerState(false);
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 900) {
                setDrawerState(false);
            }
        });
    });

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});

;

(function () {
    const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@sulakshyamatimataji";
    const FALLBACK_LOGO = "https://ik.imagekit.io/sulaksya/logo.webp";
    const liveContainer = document.getElementById("liveContainer");
    const liveStatus = document.getElementById("liveStatus");
    const playlistGrid = document.getElementById("playlistGrid");
    const playlistCount = document.getElementById("playlistCount");
    const playlistError = document.getElementById("playlistError");

    function escapeHTML(value = "") {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function isSafeUrl(url = "", fallback = YOUTUBE_CHANNEL_URL) {
        try {
            const parsed = new URL(url, window.location.origin);
            if (parsed.protocol === "https:" || parsed.protocol === "http:") {
                return parsed.href;
            }
        } catch (_) {
            // Invalid URL
        }
        return fallback;
    }

    function setLiveStatus(text, active = false) {
        if (!liveStatus) return;
        liveStatus.classList.toggle("active", active);
        liveStatus.innerHTML = `<span aria-hidden="true"></span>${escapeHTML(text)}`;
    }

    function showOfflineCard() {
        if (!liveContainer) return;
        liveContainer.innerHTML = `
            <div class="offline-card">
                <div class="offline-symbol" aria-hidden="true">✦</div>
                <h3>No live class right now</h3>
                <p>When YouTube live stream, the live thumbnail, title and teaching information will automatically appear here.</p>
                <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" class="watch-button">
                    <span>Open YouTube Channel</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        `;
    }

    function showLive(video) {
        if (!liveContainer) return;
        const title = video.title || "Live Class";
        const description = video.description || "Live teaching from Sulakshya Mati Mataji.";
        const thumbnail = isSafeUrl(video.thumbnail, FALLBACK_LOGO);
        const videoUrl = isSafeUrl(video.videoUrl, YOUTUBE_CHANNEL_URL);
        const shortDesc = description.length > 280 ? description.substring(0, 280) + "..." : description;

        liveContainer.innerHTML = `
            <div class="live-card">
                <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="live-thumbnail" aria-label="${escapeHTML(title)}">
                    <img decoding="async" width="480" height="360" src="${thumbnail}" alt="${escapeHTML(title)} — Live Pravachan stream thumbnail" />
                </a>
                <div class="live-content">
                    <div class="live-badge"><span aria-hidden="true">●</span>LIVE NOW</div>
                    <h3 class="live-title">${escapeHTML(title)}</h3>
                    <p class="live-description">${escapeHTML(shortDesc)}</p>
                    <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="watch-button">
                        <span>Watch Live</span>
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        `;
    }

    function showPlaylists(playlists) {
        if (!playlistGrid || !playlistCount) return;

        if (!Array.isArray(playlists) || playlists.length === 0) {
            playlistGrid.innerHTML = `<div class="message-box">No public playlists were found on the channel.</div>`;
            playlistCount.textContent = "";
            return;
        }

        playlistCount.textContent = `${playlists.length} playlists`;
        playlistGrid.innerHTML = playlists.map((playlist) => {
            const title = playlist.title || "Untitled Playlist";
            const thumbnail = isSafeUrl(playlist.thumbnail, FALLBACK_LOGO);
            const count = playlist.videoCount !== undefined && playlist.videoCount !== null && playlist.videoCount !== ""
                ? playlist.videoCount
                : "";
            const url = isSafeUrl(playlist.url, YOUTUBE_CHANNEL_URL);

            return `
                <a href="${url}" target="_blank" rel="noopener noreferrer" class="playlist-card">
                    <div class="playlist-thumbnail">
                        <img decoding="async" width="480" height="360" src="${thumbnail}" alt="${escapeHTML(title)} — Pravachan playlist thumbnail" loading="lazy" />
                        <span class="playlist-play" aria-hidden="true">▶</span>
                    </div>
                    <div class="playlist-info">
                        <h3>${escapeHTML(title)}</h3>
                        <p>${count !== "" ? `${escapeHTML(count)} videos · ` : ""}Open playlist on YouTube <span aria-hidden="true">↗</span></p>
                    </div>
                </a>
            `;
        }).join("");
    }

    async function loadYouTubeData() {
        try {
            const response = await fetch("/api/youtube", {
                method: "GET",
                headers: { "Accept": "application/json" },
                cache: "no-store"
            });

            if (!response.ok) throw new Error(`Server returned ${response.status}`);
            const data = await response.json();
            if (!data.success) throw new Error(data.error || "YouTube API failed.");

            if (data.live) {
                setLiveStatus("Live now", true);
                showLive(data.live);
            } else {
                setLiveStatus("No live class");
                showOfflineCard();
            }

            showPlaylists(data.playlists || []);
            playlistError?.classList.add("hidden");
        } catch (error) {
            console.warn("YouTube loading error:", error);
            setLiveStatus("Unable to refresh YouTube");
            if (liveContainer) {
                liveContainer.innerHTML = `
                    <div class="offline-card">
                        <div class="offline-symbol" aria-hidden="true">!</div>
                        <h3>YouTube data temporarily unavailable</h3>
                        <p>Please visit the YouTube channel directly to see the latest classes and live streams.</p>
                        <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" class="watch-button">
                            <span>Open YouTube</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                `;
            }
            if (playlistGrid) playlistGrid.innerHTML = "";
            if (playlistCount) playlistCount.textContent = "";
            if (playlistError) {
                playlistError.classList.remove("hidden");
                playlistError.textContent = "We could not load the playlists right now.";
            }
        }
    }

    loadYouTubeData();
    setInterval(loadYouTubeData, 2 * 60 * 1000);
})();

// Native book link keeps working without JavaScript; normal activation opens the reader.
const bookCard = document.getElementById('book-card-1');
const showBook = () => openFlipbook(bookCard.href, 'कर्म का प्रभाव');
bookCard?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showBook();
});
bookCard?.addEventListener('keydown', event => {
    if (event.key === ' ') { event.preventDefault(); showBook(); }
});
document.getElementById('pdf-modal-close')?.addEventListener('click', closePdfModal);
