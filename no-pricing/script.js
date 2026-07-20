document.addEventListener('DOMContentLoaded', () => {
    // Project Data
    const mainProjects = {
        "Volvo": {
            title: "Volvo Stellaris",
            description: "Volvo Internship Competition. An initiative to build an end-to-end workflow entirely in Vizcom without conventional modeling. Successfully utilized AI for 3D modeling and completed final renderings within an accelerated two-week timeframe.",
            award: false,
            images: [
                'optimized/volvo/volvo_01.webp', 
                'optimized/volvo/volvo_02.webp', 
                'optimized/volvo/volvo_05.webp', 
                'optimized/volvo/volvo_06.webp', 
                'optimized/volvo/volvo_07.webp', 
                'optimized/volvo/volvo_08.webp', 
                'optimized/volvo/volvo_09.webp', 
                'optimized/volvo/volvo_10.webp', 
                'optimized/volvo/volvo_11.webp',
                'optimized/volvo/volvo_03.webp', 
                'optimized/volvo/volvo_04.webp'
            ]
        },
        "Interior": {
            title: "Orbit Interior",
            description: "A project exploring the capabilities of Vizcom for interior design without traditional 3D modeling. Established a proprietary workflow encompassing the entire process from sketch to final rendering.",
            award: false,
            images: ['optimized/interior/interior_01.webp', 'optimized/interior/interior_02.webp', 'optimized/interior/interior_03.webp', 'optimized/interior/interior_04.webp', 'optimized/interior/interior_05.webp', 'optimized/interior/interior_06.webp', 'optimized/interior/interior_07.webp', 'optimized/interior/interior_08.webp']
        },
        "BMW": {
            title: "BMW 7 Series 20 Years Later",
            description: "A pioneering project from the early era of generative AI. Showcased the ability to custom-design a vehicle concept and produce a complete video narrative, overcoming early technological constraints regarding visual consistency.",
            award: false,
            images: ['BMW/[공모전 영상] 양예원_050205_01071898606.mp4']
        },
        "Gangnam": {
            title: "Gangnam",
            description: "An award-winning project reframing Gangnam—moving away from its typical cold, urban image to highlight its educational excellence and supportive systems. It portrays the city as a symbol of new beginnings and the courage to take on second chances.",
            award: true,
            images: ['gangnam/늘 시작이 되는 도시, 강남 2.mp4#t=43.0', 'optimized/gangnam/gangnam_01.webp']
        },
        "Vizcom Works": {
            title: "Vizcom Works",
            description: "While many use Vizcom, few know how to rapidly generate high-quality outputs that avoid the typical 'AI-generated' aesthetic. I have been continuously researching and developing solutions since 2025 across multiple projects.",
            award: false,
            images: ['optimized/vizcomworks/vizcomworks_01.webp', 'optimized/vizcomworks/vizcomworks_02.webp', 'optimized/vizcomworks/vizcomworks_03.webp', 'optimized/vizcomworks/vizcomworks_04.webp', 'optimized/vizcomworks/vizcomworks_05.webp', 'optimized/vizcomworks/vizcomworks_06.webp', 'optimized/vizcomworks/vizcomworks_07.webp', 'optimized/vizcomworks/vizcomworks_08.webp', 'optimized/vizcomworks/vizcomworks_09.webp', 'optimized/vizcomworks/vizcomworks_10.webp', 'optimized/vizcomworks/vizcomworks_11.webp', 'optimized/vizcomworks/vizcomworks_12.webp', 'optimized/vizcomworks/vizcomworks_13.webp', 'optimized/vizcomworks/vizcomworks_14.webp', 'optimized/vizcomworks/vizcomworks_15.webp', 'optimized/vizcomworks/vizcomworks_16.webp', 'optimized/vizcomworks/vizcomworks_17.webp']
        },
        "The Opus": {
            title: "The Opus",
            description: "Carrier The Opus Competition. A commercial video that integrates Carrier's proprietary technology with luxurious design aesthetics. Developed using various cutting-edge AI tools including Vizcom, SeaDance, and Kling.",
            award: false,
            images: ['디오퍼스/최종 검토안.mp4']
        },
        "Character Design": {
            title: "Character Design",
            description: "The winning entry for a University Mascot Design Competition. This project involved comprehensive character concept development and iteration to successfully capture and represent the institution's core identity.",
            award: true,
            images: ['optimized/캐릭터디자인/character_01.webp', 'optimized/캐릭터디자인/character_02.webp', 'optimized/캐릭터디자인/character_03.webp', 'optimized/캐릭터디자인/character_04.webp', 'optimized/캐릭터디자인/character_05.webp', 'optimized/캐릭터디자인/character_06.webp', 'optimized/캐릭터디자인/character_07.webp', 'optimized/캐릭터디자인/character_08.webp']
        },
        "Quantum": {
            title: "Quantum",
            description: "A commissioned promotional video for 'Quantum', an innovative beauty device company, focusing on product aesthetics and brand identity.",
            award: false,
            images: ['퀀텀/0122 (2)(1).mp4']
        },
        "Fashion": {
            title: "Fashion",
            description: "A comprehensive guide demonstrating the practical applications of Vizcom within the fashion industry. Originally conceptualized on Threads, the success of this content led to the creation and highly successful marketing of a specialized e-book.",
            award: false,
            images: ['패션/패션 최종.mp4']
        },
        "Mediheal": {
            title: "Mediheal",
            description: "A content project summarizing professional cosmetic staging and photography tips, successfully achieving over 500 customer conversions.",
            award: false,
            images: ['메디힐/메디힐 공유.mp4']
        }
    };

    const lectureProjects = {
        "Tutoring & Lectures": {
            title: "Tutoring & Lectures",
            description: "Educational content and comprehensive guides on advanced design workflows.",
            award: false,
            images: ['optimized/과외 및 강의/lecture_01.webp', 'optimized/과외 및 강의/lecture_02.webp', 'optimized/과외 및 강의/lecture_03.webp', 'optimized/과외 및 강의/lecture_04.webp', 'optimized/과외 및 강의/lecture_05.webp', 'optimized/과외 및 강의/lecture_06.webp', 'optimized/과외 및 강의/lecture_07.webp', 'optimized/과외 및 강의/lecture_08.webp', 'optimized/과외 및 강의/lecture_09.webp', 'optimized/과외 및 강의/lecture_10.webp', 'optimized/과외 및 강의/lecture_11.webp']
        }
    };

    const allProjects = { ...mainProjects, ...lectureProjects };

    // DOM Elements
    const projectsGrid = document.getElementById('projects-grid');
    const lecturesGrid = document.getElementById('lectures-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxVideo = document.getElementById('lightbox-video');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxLoader = document.getElementById('lightbox-loader');

    let currentProject = null;
    let currentIndex = 0;

    // Initialize Projects
    function initProjects() {
        if (projectsGrid) renderProjects(mainProjects, projectsGrid);
        if (lecturesGrid) renderProjects(lectureProjects, lecturesGrid);
    }

    function renderProjects(projectData, gridElement) {
        Object.keys(projectData).forEach(projectKey => {
            const project = projectData[projectKey];
            const images = project.images;
            if (images.length === 0) return;

            const thumbnailSrc = images[0];

            const card = document.createElement('div');
            card.className = 'project-card reveal';
            
            let mediaHtml = '';
            if (thumbnailSrc.toLowerCase().includes('.mp4')) {
                mediaHtml = `<video src="${thumbnailSrc}" autoplay loop muted playsinline style="width: 100%; height: auto; display: block;"></video>`;
            } else {
                mediaHtml = `<img src="${thumbnailSrc}" alt="${project.title} project cover" loading="lazy">`;
            }

            const awardBadgeHtml = project.award ? `<div class="award-badge"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg> Award Winner</div>` : '';

            card.innerHTML = `
                <div class="project-image-wrapper">
                    ${mediaHtml}
                    <div class="view-project-overlay">
                        <span>View Project</span>
                    </div>
                </div>
                <div class="project-info">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <h2 class="project-name" style="margin-bottom: 0;">${project.title}</h2>
                        ${awardBadgeHtml}
                    </div>
                    <div class="project-desc-wrapper">
                        <p class="project-desc">${project.description}</p>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => {
                openLightbox(projectKey, 0);
            });

            gridElement.appendChild(card);
        });
    }

    // Lightbox Logic
    function preloadImages(images) {
        images.forEach(src => {
            if (!src.toLowerCase().endsWith('.mp4')) {
                const img = new Image();
                img.src = src;
            }
        });
    }

    function openLightbox(projectKey, index) {
        currentProject = projectKey;
        currentIndex = index;
        
        const project = allProjects[projectKey];
        if (project && project.images) {
            preloadImages(project.images);
        }
        
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lightboxVideo.pause();
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxVideo.src = '';
        }, 150);
    }

    function updateLightboxImage() {
        const project = allProjects[currentProject];
        const images = project.images;
        const imgSrc = images[currentIndex];
        
        const isVideo = imgSrc.toLowerCase().includes('.mp4');
        
        lightboxLoader.style.display = 'block';
        lightboxImg.classList.remove('loaded');
        lightboxVideo.classList.remove('loaded');
        
        if (isVideo) {
            lightboxImg.style.display = 'none';
            lightboxImg.src = '';
            lightboxVideo.style.display = 'block';
            lightboxVideo.src = imgSrc;
            
            lightboxVideo.onloadeddata = () => {
                lightboxLoader.style.display = 'none';
                lightboxVideo.classList.add('loaded');
            };
        } else {
            lightboxVideo.style.display = 'none';
            lightboxVideo.pause();
            lightboxVideo.src = '';
            lightboxImg.style.display = 'block';
            lightboxImg.src = imgSrc;
            lightboxImg.alt = `${currentProject} media ${currentIndex + 1}`;
            
            if (lightboxImg.complete) {
                lightboxLoader.style.display = 'none';
                lightboxImg.classList.add('loaded');
            } else {
                lightboxImg.onload = () => {
                    lightboxLoader.style.display = 'none';
                    lightboxImg.classList.add('loaded');
                };
            }
        }
        
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    }

    function showNext() {
        if (!currentProject) return;
        const project = allProjects[currentProject];
        const images = project.images;
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxImage();
    }

    function showPrev() {
        if (!currentProject) return;
        const project = allProjects[currentProject];
        const images = project.images;
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });

    lightboxImg.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    // Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const SWIPE_THRESHOLD = 50;
        if (touchEndX < touchStartX - SWIPE_THRESHOLD) showNext();
        if (touchEndX > touchStartX + SWIPE_THRESHOLD) showPrev();
    }

    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        requestAnimationFrame(() => {
            setTimeout(() => {
                document.querySelectorAll('.reveal').forEach((el) => {
                    observer.observe(el);
                });
            }, 100);
        });
    }

    initProjects();
    initScrollAnimations();
});
