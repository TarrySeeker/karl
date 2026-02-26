/**
 * KARL_BENZ72 // CORE LOGIC
 * Dependencies: GSAP, ScrollTrigger, Lenis, Three.js
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0, 0);

    // 2. GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline();

    tl.fromTo('.nav-bar',
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
        .fromTo('.fade-up',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" },
            "-=0.5"
        );

    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach((card) => {
        gsap.fromTo(card,
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".blueprint-grid",
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    gsap.fromTo('.sync-fade-up',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: ".sync-fade-up", start: "top 85%" } }
    );

    // 3. Service card scan effect
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const scanline = card.querySelector('.scan-line');
            if (scanline) {
                gsap.fromTo(scanline,
                    { y: -30, opacity: 1 },
                    { y: card.offsetHeight + 30, opacity: 0, duration: 1.2, ease: "power1.inOut" }
                );
            }
        });
    });

    // 4. Reviews Carousel
    const track = document.querySelector('.reviews-track');
    const prevBtn = document.querySelector('.review-prev');
    const nextBtn = document.querySelector('.review-next');

    if (track && prevBtn && nextBtn) {
        let currentOffset = 0;
        const cardWidth = 400 + 24; // card width + gap

        const getMaxOffset = () => {
            const trackWidth = track.scrollWidth;
            const containerWidth = track.parentElement.offsetWidth;
            return Math.max(0, trackWidth - containerWidth);
        };

        nextBtn.addEventListener('click', () => {
            const maxOffset = getMaxOffset();
            currentOffset = Math.min(currentOffset + cardWidth, maxOffset);
            track.style.transform = `translateX(-${currentOffset}px)`;
        });

        prevBtn.addEventListener('click', () => {
            currentOffset = Math.max(currentOffset - cardWidth, 0);
            track.style.transform = `translateX(-${currentOffset}px)`;
        });

        // Touch/drag support
        let isDragging = false;
        let startX = 0;
        let dragOffset = 0;

        track.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            dragOffset = currentOffset;
            track.style.transition = 'none';
        });

        track.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const diff = startX - e.clientX;
            const maxOffset = getMaxOffset();
            currentOffset = Math.max(0, Math.min(dragOffset + diff, maxOffset));
            track.style.transform = `translateX(-${currentOffset}px)`;
        });

        const stopDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        };

        track.addEventListener('mouseup', stopDrag);
        track.addEventListener('mouseleave', stopDrag);

        // Touch events
        track.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].clientX;
            dragOffset = currentOffset;
            track.style.transition = 'none';
        }, { passive: true });

        track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const diff = startX - e.touches[0].clientX;
            const maxOffset = getMaxOffset();
            currentOffset = Math.max(0, Math.min(dragOffset + diff, maxOffset));
            track.style.transform = `translateX(-${currentOffset}px)`;
        }, { passive: true });

        track.addEventListener('touchend', stopDrag);

        // Reviews scroll-triggered animation
        const reviewCards = document.querySelectorAll('.review-card');
        reviewCards.forEach((card, i) => {
            gsap.fromTo(card,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".reviews-section",
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }

    // 5. 2GIS Map — Tyumen, Karl_benz72
    const load2GisMap = () => {
        const script = document.createElement('script');
        script.src = 'https://maps.api.2gis.ru/2.0/loader.js?pkg=full';
        script.onload = () => {
            DG.then(() => {
                const map = DG.map('map-root', {
                    center: [57.13619, 65.487612],
                    zoom: 16,
                    dragging: true,
                    touchZoom: false,
                    scrollWheelZoom: false,
                    doubleClickZoom: true,
                    boxZoom: true,
                    geoclicker: false,
                    zoomControl: false,
                    fullscreenControl: false
                });
                DG.marker([57.13619, 65.487612]).addTo(map).bindPopup('Karl_benz72');

                setTimeout(() => {
                    const dgMapEl = document.querySelector('.dg-map');
                    if (dgMapEl) {
                        dgMapEl.style.filter = "invert(100%) hue-rotate(180deg) contrast(1.2) grayscale(0.8)";
                    }
                }, 500);
            });
        };
        document.head.appendChild(script);
    };

    if (document.getElementById('map-root')) {
        load2GisMap();
    }
});
