// Social page behavior. Loaded after the page markup.

const siteData = {
    navigation: [
        { id: "home", label: "Home", url: "/", isActive: false },
        { id: "jeevan-parichay", label: "Jeevan Parichay", url: "/#life-journey-timeline", isActive: false },
        { id: "classes-pravachan", label: "Classes & Pravachan", url: "/classes-and-pravachan/", isActive: false },
        { id: "social-media", label: "Social Media", url: "/social-media/", isActive: true }
    ],
    socialLinks: [
        { icon: "fa-whatsapp", url: "https://chat.whatsapp.com/HQfI0VhnyRm3na3HIuAePK", class: "whatsapp", label: "WhatsApp" },
        { icon: "fa-instagram", url: "https://www.instagram.com/sunder_sulakshya?igsh=MzVjN2I2dndkdHZ6", class: "instagram", label: "Instagram" },
        { icon: "fa-youtube", url: "https://www.youtube.com/@sulakshyamatimataji", class: "youtube", label: "YouTube" },
        { icon: "fa-facebook-f", url: "https://www.facebook.com/share/1EFL8fjfsD/", class: "facebook", label: "Facebook" }
    ]
};

const instagramAccounts = [
    {
        handle: 'Official Instagram channel',
        phoneImg: 'https://ik.imagekit.io/sulaksya/insta1.1.webp?updatedAt=1796705908996',
        phoneAlt: 'Instagram profile @sunder_sulakshya on mobile',
        bannerImg: 'https://ik.imagekit.io/sulaksya/insta1.2.webp?updatedAt=1796705908871',
        bannerAlt: 'Instagram profile header for @sunder_sulakshya',
        link: 'https://www.instagram.com/sunder_sulakshya?stkn=cG9xc244enltMGx3',
        btnText: 'Open @sunder_sulakshya'
    },
    {
        handle: 'Daily Quotes and Motivation',
        phoneImg: 'https://ik.imagekit.io/sulaksya/insta2.1.webp?updatedAt=1796705909014',
        phoneAlt: 'Instagram profile @sulakshya.ink on mobile',
        bannerImg: 'https://ik.imagekit.io/sulaksya/insta2.2.webp?updatedAt=1796705908963',
        bannerAlt: 'Instagram profile header for @sulakshya.ink',
        link: 'https://www.instagram.com/team_sunder_lakshya/',
        btnText: 'Open @sulakshya.ink'
    },
    {
        handle: 'Fanpage',
        phoneImg: 'https://ik.imagekit.io/sulaksya/insta3.1.webp',
        phoneAlt: 'Instagram fan page @sulakshya_diaries on mobile',
        bannerImg: 'https://ik.imagekit.io/sulaksya/insta3.2.webp',
        bannerAlt: 'Instagram profile header for @sulakshya_diaries',
        link: 'https://www.instagram.com/',
        btnText: 'Open @sulakshya_diaries'
    }
];

let currentInstaIndex = 0;

function setInstaSlide(index) {
    currentInstaIndex = (index + instagramAccounts.length) % instagramAccounts.length;
    const account = instagramAccounts[currentInstaIndex];

    const phoneImg = document.getElementById('insta-phone-img');
    const bannerImg = document.getElementById('insta-banner-img');
    const instaLink = document.getElementById('insta-link');
    const handleLabel = document.getElementById('insta-handle-label');
    const instaScreen = document.getElementById('content-instagram');

    if (phoneImg && bannerImg) {
        phoneImg.classList.remove('slide-fade');
        bannerImg.classList.remove('slide-fade');
        void phoneImg.offsetWidth;

        phoneImg.src = account.phoneImg;
        phoneImg.alt = account.phoneAlt;
        bannerImg.src = account.bannerImg;
        bannerImg.alt = account.bannerAlt;

        phoneImg.classList.add('slide-fade');
        bannerImg.classList.add('slide-fade');
    }

    if (instaLink) {
        instaLink.href = account.link;
        instaLink.textContent = account.btnText;
    }

    if (handleLabel) {
        handleLabel.textContent = account.handle;
    }

    if (instaScreen) {
        instaScreen.scrollTop = 0;
    }

    const dots = document.querySelectorAll('.insta-dot');
    dots.forEach((dot, idx) => {
        if (idx === currentInstaIndex) {
            dot.classList.remove('w-2', 'bg-[#4c1020]/25', 'hover:bg-[#4c1020]/50');
            dot.classList.add('w-6', 'bg-ig');
            dot.setAttribute('aria-current', 'true');
        } else {
            dot.classList.remove('w-6', 'bg-ig');
            dot.classList.add('w-2', 'bg-[#4c1020]/25', 'hover:bg-[#4c1020]/50');
            dot.removeAttribute('aria-current');
        }
    });
}

function changeInstaSlide(direction) {
    setInstaSlide(currentInstaIndex + direction);
}

const platformConfig = {
    instagram: {
        ring: 'ring-ig',
        shadow: 'shadow-[0_0_20px_rgba(225,48,108,0.3)]'
    },
    youtube: {
        ring: 'ring-youtube',
        shadow: 'shadow-[0_0_20px_rgba(255,0,0,0.3)]'
    },
    spotify: {
        ring: 'ring-spotify',
        shadow: 'shadow-[0_0_20px_rgba(29,185,84,0.3)]'
    }
};

function switchPlatform(platform) {
    if (!platformConfig[platform]) return;

    const prevBtn = document.getElementById('insta-prev');
    const nextBtn = document.getElementById('insta-next');
    const indicators = document.getElementById('insta-indicators');

    const isInsta = platform === 'instagram';
    if (prevBtn) prevBtn.classList.toggle('hidden', !isInsta);
    if (nextBtn) nextBtn.classList.toggle('hidden', !isInsta);
    if (indicators) indicators.classList.toggle('hidden', !isInsta);

    document.querySelectorAll('.phone-content').forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('fade-in-panel');
    });

    const targetContent = document.getElementById(`content-${platform}`);
    if (targetContent) {
        targetContent.classList.remove('hidden');
        void targetContent.offsetWidth;
        targetContent.classList.add('fade-in-panel');
    }

    document.querySelectorAll('.action-content').forEach(action => {
        action.classList.add('hidden');
        action.classList.remove('flex', 'fade-in-panel');
    });

    const targetAction = document.getElementById(`action-${platform}`);
    if (targetAction) {
        targetAction.classList.remove('hidden');
        targetAction.classList.add('flex');
        void targetAction.offsetWidth;
        targetAction.classList.add('fade-in-panel');
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove(
            'ring-2',
            platformConfig.instagram.ring,
            platformConfig.youtube.ring,
            platformConfig.spotify.ring,
            platformConfig.instagram.shadow,
            platformConfig.youtube.shadow,
            platformConfig.spotify.shadow
        );

        const textSpan = btn.querySelector('span');
        if (textSpan) {
            textSpan.classList.remove('text-[#fff8ea]', 'text-slate-100', 'text-slate-200');
            textSpan.classList.add('text-[#e8d8b5]');
        }
    });

    const activeBtn = document.getElementById(`btn-${platform}`);
    if (activeBtn) {
        activeBtn.classList.add('ring-2', platformConfig[platform].ring, platformConfig[platform].shadow);

        const textSpan = activeBtn.querySelector('span');
        if (textSpan) {
            textSpan.classList.remove('text-[#e8d8b5]', 'text-slate-400');
            textSpan.classList.add('text-[#fff8ea]');
        }
    }
}

document.addEventListener('keydown', (e) => {
    const instaContent = document.getElementById('content-instagram');
    if (instaContent && !instaContent.classList.contains('hidden')) {
        if (e.key === 'ArrowLeft') changeInstaSlide(-1);
        if (e.key === 'ArrowRight') changeInstaSlide(1);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Inject Dynamic Nav Links
    const navContainer = document.getElementById('dynamic-nav');
    if (navContainer && !navContainer.querySelector('.nav-link')) {
        siteData.navigation.forEach(nav => {
            const a = document.createElement('a');
            a.href = nav.url;
            a.className = `nav-link ${nav.isActive ? 'active' : ''}`;
            a.dataset.page = nav.id;
            a.innerHTML = `<b>${nav.label}</b>`;
            navContainer.appendChild(a);
        });
    }

    // Inject Dynamic Social Links
    const socialContainer = document.getElementById('dynamic-socials');
    if (socialContainer) {
        siteData.socialLinks.forEach(social => {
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

    // Navbar & Mobile Drawer Logic
    const navbar = document.querySelector('.site-navbar');
    const links = document.querySelectorAll('.nav-link');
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

    links.forEach(link => {
        link.addEventListener('click', () => setDrawerState(false));
    });

    // Initialize first slide
    setInstaSlide(0);
});

// Platform and Instagram navigation controls.
['instagram', 'youtube', 'spotify'].forEach(platform => {
    document.getElementById(`btn-${platform}`)?.addEventListener('click', () => switchPlatform(platform));
});
document.getElementById('insta-prev')?.addEventListener('click', () => changeInstaSlide(-1));
document.getElementById('insta-next')?.addEventListener('click', () => changeInstaSlide(1));
document.querySelectorAll('.insta-dot').forEach((button, index) => {
    button.addEventListener('click', () => setInstaSlide(index));
});
