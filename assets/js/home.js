// Home page behavior. Loaded after the page markup.

(function () {
    const section = document.getElementById('life-journey-timeline');
    const container = document.getElementById('lj-timeline-container');
    const progressBar = document.getElementById('lj-spine-progress-bar');

    window.setTimelineLanguageMode = function (mode) {
        if (!section) return;
        section.classList.remove('lang-both', 'lang-hi', 'lang-en');
        section.classList.add('lang-' + mode);

        const buttons = {
            both: document.getElementById('lj-btn-both'),
            hi: document.getElementById('lj-btn-hi'),
            en: document.getElementById('lj-btn-en')
        };

        Object.keys(buttons).forEach((key) => {
            const btn = buttons[key];
            if (!btn) return;
            if (key === mode) {
                btn.classList.add('bg-[#4c1020]', 'text-[#FFFEFA]', 'shadow-sm');
                btn.classList.remove('text-[#584943]', 'hover:text-[#4c1020]');
            } else {
                btn.classList.remove('bg-[#4c1020]', 'text-[#FFFEFA]', 'shadow-sm');
                btn.classList.add('text-[#584943]', 'hover:text-[#4c1020]');
            }
        });

        updateTimelineSpineProgress();
    };

    function updateTimelineSpineProgress() {
        if (!progressBar || !container) return;
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const totalScrollable = rect.height - windowHeight * 0.45;
        const scrolled = windowHeight * 0.55 - rect.top;

        const percentage = Math.max(0, Math.min(100, (scrolled / Math.max(1, totalScrollable)) * 100));
        progressBar.style.height = percentage.toFixed(1) + '%';
    }

    function initTimelineAnimations() {
        if (!section) return;
        const rows = section.querySelectorAll('.lj-reveal');

        if ('IntersectionObserver' in window) {
            let visibleBatchIndex = 0;
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const delay = (visibleBatchIndex++ % 4) * 80;
                            setTimeout(() => {
                                entry.target.classList.add('is-visible');
                            }, delay);
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
            );

            rows.forEach((row) => observer.observe(row));
        } else {
            rows.forEach((row) => row.classList.add('is-visible'));
        }

        updateTimelineSpineProgress();
        window.addEventListener('scroll', updateTimelineSpineProgress, { passive: true });
        window.addEventListener('resize', updateTimelineSpineProgress, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTimelineAnimations);
    } else {
        initTimelineAnimations();
    }
})();

;

(function () {
    const updatesData = [
        {
            title: "Sanmati Sunder Shravak Sanskar Shivir",
            totalPhotosLabel: "1 / 5 updates",
            image: "https://ik.imagekit.io/sulaksya/1.webp",
            alt: "Sanmati Sunder Shravak Sanskar Shivir 2026 announcement",
            paragraphs: [
                "Sanmati Sunder Shravak Sanskar Shivir 2026 was a ten-day spiritual camp organized during the sacred Paryushan Parva, dedicated to the principles of Sanyam (Self-restraint), Tap (Austerity), and Tyag (Renunciation).",
                "Through Pratikraman, Samayik, Puja, and various religious activities, the Shivir inspired participants to deepen their spiritual awareness, embrace Jain values, and progress on the path of inner purification."
            ]
        },
        {
            title: "Sunder Yuva Manch",
            totalPhotosLabel: "2 / 5 updates",
            image: "https://ik.imagekit.io/sulaksya/2.webp",
            alt: "Sunder Yuva Manch emblem with the motto Seva, Sanskar, Samarpan",
            paragraphs: [
                "Sunder Yuva Manch is a Digambara Jain youth organization guided by the blessings of Param Pujya Tapasvi Acharya Shri 108 Sunder Sagar Ji Maharaj and Param Pujya Aryika Sulakshyamati Mata Ji.",
                "Rooted in सेवा (Service), संस्कार (Values), and समर्पण (Dedication), it unites over 500 members committed to serving Jain saints, preserving Jain heritage, and inspiring a spiritually awakened and socially responsible younger generation."
            ]
        },
        {
            title: "Kaun Banega Gyanpati",
            totalPhotosLabel: "3 / 5 updates",
            image: "https://ik.imagekit.io/sulaksya/3.webp",
            alt: "Kaun Banega Gyanpati quiz emblem",
            paragraphs: [
                "Kaun Banega Gyanpati (कौन बनेगा ज्ञानपति) is an engaging quiz competition based on Jain Dharma, sacred scriptures, and spiritual literature.",
                "With exciting prizes for winners, the initiative aims to inspire participants to deepen their understanding of Jain philosophy, explore the wisdom of Jain Shastras, and cultivate a lifelong interest in spiritual learning."
            ]
        },
        {
            title: "Karma Ka Prabhaav",
            totalPhotosLabel: "4 / 5 updates",
            image: "https://ik.imagekit.io/sulaksya/4.webp",
            alt: "Karma Ka Prabhav discourse emblem: Kab, Kaise Aur Kyon",
            paragraphs: [
                "Karma Ka Prabhav is an insightful Swadhyay and spiritual discourse series by Param Pujya Aryika Shri Sulakshanamati Mataji, exploring the profound science of Karma in Jain philosophy.",
                "The series explains how karmas bind to the soul, bear fruit, and influence various circumstances of life. Through enlightening teachings on Mohaniya Karma, Mithyatva, and the purification of the soul, Mataji guides individuals towards greater self-awareness and spiritual understanding.",
                "The initiative aims to inspire people to overcome delusion, embrace righteous conduct, and understand the significance of spiritual practices in shedding accumulated karma, ultimately progressing towards inner purity and liberation."
            ]
        },
        {
            title: "The Ratnatray Show (Gatha ~ Pradeep Se Sunder, Jagatpujya Digambar)",
            totalPhotosLabel: "5 / 5 updates",
            image: "https://ik.imagekit.io/sulaksya/5.webp",
            alt: "Ratnatraya emblem",
            paragraphs: [
                "A grand Jain musical and cultural stage production was held on November 14, 2026, at Pratap Stadium, Niwai, Rajasthan, commemorating the 50th Birth Mahotsav of Param Pujya Divya Tapasvi Acharya Shri 108 Sundar Sagar Ji Maharaj.",
                "Through a captivating blend of devotional music, dance, drama, and storytelling, the event beautifully portrayed the inspiring life journey, spiritual accomplishments, supreme renunciation, and timeless teachings of Acharya Shri.",
                "This magnificent celebration honored the rich heritage of Jainism while inspiring devotion, spiritual awakening, and a deeper connection with Jain values."
            ]
        }
    ];

    let currentIndex = 0;

    const photoEl = document.getElementById("lu-active-photo");
    const counterEl = document.getElementById("lu-photo-counter");
    const dateEl = document.getElementById("lu-date");
    const titleEl = document.getElementById("lu-title");
    const paragraphsEl = document.getElementById("lu-paragraphs");
    const dotsContainer = document.getElementById("lu-dots");
    const prevBtn = document.getElementById("lu-prev-btn");
    const nextBtn = document.getElementById("lu-next-btn");

    if (!photoEl || !dotsContainer || !updatesData.length) return;

    updatesData.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "lu-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Go to update ${idx + 1}`);
        dot.addEventListener("click", () => renderUpdate(idx));
        dotsContainer.appendChild(dot);
    });

    const dotEls = Array.from(dotsContainer.querySelectorAll(".lu-dot"));

    function renderUpdate(index) {
        currentIndex = (index + updatesData.length) % updatesData.length;
        const item = updatesData[currentIndex];

        photoEl.style.opacity = "0.25";
        paragraphsEl.style.opacity = "0.35";
        paragraphsEl.style.transform = "translateY(6px)";

        setTimeout(() => {
            photoEl.src = item.image;
            photoEl.alt = item.alt;
            photoEl.style.opacity = "1";

            counterEl.textContent = item.totalPhotosLabel;
            dateEl.textContent = "Initiatives";
            titleEl.textContent = item.title;

            paragraphsEl.innerHTML = item.paragraphs
                .map((text) => `<p>${text}</p>`)
                .join("");

            paragraphsEl.style.opacity = "1";
            paragraphsEl.style.transform = "translateY(0)";
        }, 150);

        dotEls.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    prevBtn?.addEventListener("click", () => renderUpdate(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderUpdate(currentIndex + 1));
})();

;

(function () {
    const track = document.getElementById("srg-track");
    const prevBtn = document.getElementById("srg-prev");
    const nextBtn = document.getElementById("srg-next");

    if (!track || !prevBtn || !nextBtn) return;

    const pages = [
        [
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/A.webp?updatedAt=1796812538279",
                alt: "Sulakshya Mati Mataji reading a book"
            },
            { type: "quote", italic: "Being Lonely is Painful", sub: "BUT BEING WITH THE WRONG PEOPLE<br>IS MORE PAINFUL..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/B.webp",
                alt: "Sulakshya Mati Mataji smiling while seated at a microphone"
            },
            { type: "quote", italic: "Not Everything", sub: "NEEDS AN EXPLANATION...<br>TIME WILL TEACH<br>EVERYTHING..." },
            { type: "quote", italic: "Silence is Better", sub: "THAN WORDS THAT<br>WILL BE MISUNDERSTOOD..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/C.webp",
                alt: "Sulakshya Mati Mataji with hands joined in prayer"
            },
            { type: "quote", italic: "Losing the Wrong People", sub: "IS NOT A LOSS,<br>IT IS SPACE <br>FOR PEACE..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/D.webp?updatedAt=1796812538176",
                alt: "Sulakshya Mati Mataji in profile with her hand resting on her chin"
            }
        ],
        [
            { type: "quote", italic: "Protect Your Stillness", sub: "NOT EVERYONE DESERVES<br>ACCESS TO YOUR INNER WORLD..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/E.webp",
                alt: "Sulakshya Mati Mataji smiling with her hand near her chin"
            },
            { type: "quote", italic: "Growth Often Feels", sub: "LIKE LETTING GO<br>BEFORE IT FEELS LIKE GAINING..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/F.webp",
                alt: "Sulakshya Mati Mataji seated outdoors"
            },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/G.webp",
                alt: "Sulakshya Mati Mataji seated beside a devotee"
            },
            { type: "quote", italic: "Some Lessons", sub: "CAN ONLY BE LEARNED<br>WHEN EVERYTHING GOES QUIET..." },
            {
                type: "photo",
                src: "https://ik.imagekit.io/sulaksya/H.webp",
                alt: "Sulakshya Mati Mataji studying an open book"
            },
            { type: "quote", italic: "Truth Never Needs", sub: "TO SHOUT TO BE HEARD,<br>IT WAITS PATIENTLY..." }
        ]
    ];

    const mobilePairs = [];
    pages.forEach((page) => {
        for (let i = 0; i < page.length; i += 2) {
            const first = page[i];
            const second = page[i + 1];
            if (first && second) {
                mobilePairs.push({
                    photo: first.type === "photo" ? first : second,
                    quote: first.type === "quote" ? first : second
                });
            }
        }
    });

    let pageIndex = 0;
    let mobilePairIndex = 0;
    let isMobileView = window.innerWidth <= 520;
    let resizeTimer = null;

    function buildTileHTML(tile, delayMs) {
        const delayStyle = `style="animation-delay: ${delayMs}ms"`;
        if (tile.type === "photo") {
            return `
                <div class="srg-cell srg-photo-cell" ${delayStyle}>
                    <img src="${tile.src}" alt="${tile.alt}" loading="lazy" decoding="async" width="1080" height="1080" />
                </div>
            `;
        }
        return `
            <div class="srg-cell srg-quote-cell" ${delayStyle}>
                <p class="srg-italic-line">${tile.italic}</p>
                <p class="srg-sub-line">${tile.sub}</p>
            </div>
        `;
    }

    function render() {
        if (isMobileView) {
            const pair = mobilePairs[mobilePairIndex] || mobilePairs[0];
            const orderedTiles = mobilePairIndex % 2 === 0
                ? [pair.photo, pair.quote]
                : [pair.quote, pair.photo];

            track.innerHTML = orderedTiles
                .map((tile, i) => buildTileHTML(tile, i * 65))
                .join("");
        } else {
            const tiles = pages[pageIndex] || pages[0];
            track.innerHTML = tiles
                .map((tile, i) => buildTileHTML(tile, i * 55))
                .join("");
        }
    }

    prevBtn.addEventListener("click", () => {
        if (isMobileView) {
            mobilePairIndex = (mobilePairIndex - 1 + mobilePairs.length) % mobilePairs.length;
        } else {
            pageIndex = (pageIndex - 1 + pages.length) % pages.length;
        }
        render();
    });

    nextBtn.addEventListener("click", () => {
        if (isMobileView) {
            mobilePairIndex = (mobilePairIndex + 1) % mobilePairs.length;
        } else {
            pageIndex = (pageIndex + 1) % pages.length;
        }
        render();
    });

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const nowMobile = window.innerWidth <= 520;
            if (nowMobile !== isMobileView) {
                isMobileView = nowMobile;
                render();
            }
        }, 100);
    }, { passive: true });

    render();
})();

;

const siteData = {
    heroImages: [
        { src: "https://ik.imagekit.io/sulaksya/hero1.webp", alt: "Sulakshya Mati Mataji with the message: Beautiful goals are the true way of life" },
        { src: "https://ik.imagekit.io/sulaksya/hero2.webp", alt: "The art of renunciation, austerity and spiritual practice" },
        { src: "https://ik.imagekit.io/sulaksya/hero3.webp", alt: "Sulakshya Mati Mataji with the message: Be valuable, not available" },
        { src: "https://ik.imagekit.io/sulaksya/hero4.webp", alt: "Sunder Lakshya special discourse poster with childhood and recent portraits" },
        { src: "https://ik.imagekit.io/sulaksya/hero5.webp", alt: "Sulakshya Mati Mataji with the message: Everything works if you work; everything stops if you stop" },
        { src: "https://ik.imagekit.io/sulaksya/hero6.webp", alt: "The awakening of a spiritual journey, 10 October" },
        { src: "https://ik.imagekit.io/sulaksya/hero7.webp", alt: "Childhood portrait: The arrival of the soul, 8 October" },
        { src: "https://ik.imagekit.io/sulaksya/hero8.webp", alt: "Sulakshya Mati Mataji: The arrival of the soul, 8 October" }
    ],

    mobileHeroImages: [
        { src: "https://ik.imagekit.io/sulaksya/post1.webp", alt: "Sulakshya Mati Mataji with the message: Beautiful goals are the true way of life" },
        { src: "https://ik.imagekit.io/sulaksya/post2.webp", alt: "The art of renunciation, austerity and spiritual practice" },
        { src: "https://ik.imagekit.io/sulaksya/post3.webp", alt: "Sulakshya Mati Mataji with the message: Be valuable, not available" },
        { src: "https://ik.imagekit.io/sulaksya/post4.webp", alt: "Sunder Lakshya special discourse poster with childhood and recent portraits" },
        { src: "https://ik.imagekit.io/sulaksya/post5.webp", alt: "Childhood portrait: The arrival of the soul, 8 October" },
        { src: "https://ik.imagekit.io/sulaksya/post6.webp", alt: "Sulakshya Mati Mataji with the message: Everything works if you work; everything stops if you stop" },
        { src: "https://ik.imagekit.io/sulaksya/post7.webp", alt: "The awakening of a spiritual journey, 10 October" },
        { src: "https://ik.imagekit.io/sulaksya/post8.webp", alt: "Sulakshya Mati Mataji: The arrival of the soul, 8 October" }
    ],

    navigation: [
        { id: "home", label: "Home", url: "/", isActive: true },
        { id: "jeevan-parichay", label: "Jeevan Parichay", url: "#life-journey-timeline", isActive: false },
        { id: "classes-pravachan", label: "Classes & Pravachan", url: "/classes-and-pravachan/", isActive: false },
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
    // --- Sync Copyright Year ---
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // --- Global Scroll Reveal Observer ---
    const revealElements = document.querySelectorAll('.anim-reveal');
    if ('IntersectionObserver' in window) {
        let revealBatchCount = 0;
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = (revealBatchCount++ % 4) * 75;
                    setTimeout(() => {
                        entry.target.classList.add('is-revealed');
                    }, delay);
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

    // --- Lightbox Video Modal Logic ---
    const openModalBtn = document.getElementById('open-video-modal');
    const closeModalBtn = document.getElementById('close-video-modal');
    const videoModal = document.getElementById('videoModal');
    const playerContainer = document.getElementById('youtube-player-container');
    const videoID = "2Zi8lbomEE8";

    if (openModalBtn && videoModal && playerContainer) {
        const openVideo = () => {
            videoModal.classList.add('active');
            document.body.classList.add('drawer-open');
            const originParam = window.location.origin && window.location.origin !== "null"
                ? `&origin=${encodeURIComponent(window.location.origin)}`
                : "";

            playerContainer.innerHTML = `
                <div class="relative w-full h-full flex flex-col">
                    <iframe
                        class="w-full h-full flex-1"
                        src="https://www.youtube-nocookie.com/embed/${videoID}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1${originParam}"
                        title="The real struggle to be a Jain monk"
                        frameborder="0"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen>
                    </iframe>
                    <div class="bg-[#141414] px-4 py-2 text-right text-xs text-neutral-300 border-t border-white/10">
                        <a href="https://www.youtube.com/watch?v=${videoID}" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-400">
                            Open video on YouTube
                        </a>
                    </div>
                </div>
            `;
        };

        openModalBtn.addEventListener('click', openVideo);
        openModalBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openVideo();
            }
        });

        const closeModal = () => {
            videoModal.classList.remove('active');
            document.body.classList.remove('drawer-open');
            playerContainer.innerHTML = "";
        };

        if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) closeModal();
        });
    }

    // --- Inject Top Hero Slider (Mobile 4:5 vs Desktop) ---
    const heroSlidesContainer = document.getElementById('hero-slides-container');
    const heroDotsContainer = document.getElementById('hero-dots-container');

    if (heroSlidesContainer && heroDotsContainer && siteData.heroImages) {
        const mobileQuery = window.matchMedia('(max-width: 767px)');
        let currentSlide = 0;
        let autoPlayInterval;
        let renderVersion = 0;
        const hero = heroSlidesContainer.closest('.hero-banner-container');

        const getActiveImages = () => {
            if (
                mobileQuery.matches &&
                Array.isArray(siteData.mobileHeroImages) &&
                siteData.mobileHeroImages.length > 0
            ) {
                return siteData.mobileHeroImages;
            }
            return siteData.heroImages;
        };

        const goToSlide = (index) => {
            const slides = heroSlidesContainer.querySelectorAll('.hero-slide');
            const dots = heroDotsContainer.querySelectorAll('.hero-dot');
            if (!slides.length || !dots.length) return;

            slides[currentSlide]?.classList.remove('active');
            dots[currentSlide]?.classList.remove('active');

            currentSlide = (index + slides.length) % slides.length;

            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                autoPlayInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
            }
        };

        const renderCarousel = () => {
            const images = getActiveImages();
            if (!images.length) return;
            if (currentSlide >= images.length) currentSlide = 0;

            const version = ++renderVersion;
            clearInterval(autoPlayInterval);
            hero.classList.remove('hero-ready');
            heroSlidesContainer.innerHTML = '';
            heroDotsContainer.innerHTML = '';

            images.forEach((item, index) => {
                const src = typeof item === 'string' ? item : item.src;
                const alt = typeof item === 'string'
                    ? `Aarika Shri 105 Sulakshya Mati Mataji — Hero Banner ${index + 1}`
                    : item.alt;

                const slide = document.createElement('div');
                slide.className = `hero-slide ${index === currentSlide ? 'active' : ''}`;
                slide.innerHTML = `<img src="${src}" alt="${alt}" width="${mobileQuery.matches ? 1122 : 3375}" height="${mobileQuery.matches ? 1402 : 1688}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
                heroSlidesContainer.appendChild(slide);

                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `hero-dot ${index === currentSlide ? 'active' : ''}`;
                dot.dataset.index = String(index);
                dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                dot.addEventListener('click', () => {
                    goToSlide(index);
                    resetAutoPlay();
                });
                heroDotsContainer.appendChild(dot);
            });

            const activeImage = heroSlidesContainer.querySelector('.hero-slide.active img');
            const revealControls = async () => {
                if (activeImage.naturalWidth && activeImage.decode) {
                    try { await activeImage.decode(); } catch (_) { /* Allow navigation if decoding fails. */ }
                }
                if (version !== renderVersion) return;
                hero.classList.add('hero-ready');
                resetAutoPlay();
            };
            // Also reveal on error so visitors can move past a failed image.
            activeImage.loading = 'eager';
            if (activeImage.complete) revealControls();
            else {
                activeImage.addEventListener('load', revealControls, { once: true });
                activeImage.addEventListener('error', revealControls, { once: true });
            }
        };

        document.getElementById('prev-slide')?.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetAutoPlay();
        });

        document.getElementById('next-slide')?.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetAutoPlay();
        });

        mobileQuery.addEventListener('change', renderCarousel);
        renderCarousel();
    }

    // --- Inject Dynamic Nav Links ---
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

    // --- Inject Dynamic Social Links ---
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

    // --- Navbar & Drawer Logic ---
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

    // --- Smooth Anchor Scroll & Mobile Drawer Close ---
    links.forEach(link => {
        const hrefAttr = link.getAttribute('href') || '';
        if (hrefAttr.startsWith('#')) {
            link.addEventListener('click', (e) => {
                const targetEl = document.querySelector(hrefAttr);
                if (targetEl) {
                    e.preventDefault();
                    setDrawerState(false);
                    links.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    const navOffset = 75;
                    const targetY = targetEl.getBoundingClientRect().top + window.scrollY - navOffset;
                    window.scrollTo({ top: targetY, behavior: 'smooth' });
                }
            });
        }
    });

    const currentPath = window.location.pathname;
    links.forEach(link => {
        const hrefAttr = link.getAttribute('href') || '';
        if (hrefAttr.startsWith('#')) return;
        try {
            const linkPath = new URL(link.href, window.location.href).pathname;
            if (currentPath.includes(linkPath) && linkPath !== "/") {
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        } catch (_) {
            // Ignore relative path parsing edge cases
        }
    });
});

// Timeline language controls.
['both', 'hi', 'en'].forEach(mode => {
    document.getElementById(`lj-btn-${mode}`)?.addEventListener('click', () => setTimelineLanguageMode(mode));
});
