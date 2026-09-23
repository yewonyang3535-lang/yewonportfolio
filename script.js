document.addEventListener('DOMContentLoaded', () => {
    // Project Data
    const mainProjects = {
        "Pilates Mobility": {
            title: "Pilates Mobility",
            description: "A visionary future mobility project designed for wellness and seamless Pilates movements on the go. Developed through a 200% Vizcom AI-driven workflow from initial sketch to final renderings without conventional 3D modeling.",
            award: false,
            featured: true,
            images: [
                'optimized/pilates-mobility/pilates_01.webp',
                '필라테스 모빌리티/0.mp4',
                'optimized/pilates-mobility/pilates_02.webp',
                'optimized/pilates-mobility/pilates_03.webp',
                'optimized/pilates-mobility/pilates_04.webp',
                'optimized/pilates-mobility/pilates_05.webp',
                'optimized/pilates-mobility/pilates_06.webp',
                'optimized/pilates-mobility/pilates_07.webp',
                'optimized/pilates-mobility/pilates_08.webp',
                'optimized/pilates-mobility/pilates_09.webp',
                'optimized/pilates-mobility/pilates_10.webp',
                'optimized/pilates-mobility/pilates_11.webp',
                'optimized/pilates-mobility/pilates_12.webp',
                'optimized/pilates-mobility/pilates_13.webp',
                'optimized/pilates-mobility/pilates_14.webp'
            ]
        },
        "Volvo": {
            title: "Volvo Stellaris",
            description: "Volvo Internship Competition. An initiative to build an end-to-end workflow entirely in Vizcom without conventional modeling. Successfully utilized AI for 3D modeling and completed final renderings within an accelerated two-week timeframe.",
            award: false,
            featured: true,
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
            featured: true,
            images: ['optimized/interior/interior_01.webp', 'optimized/interior/interior_02.webp', 'optimized/interior/interior_03.webp', 'optimized/interior/interior_04.webp', 'optimized/interior/interior_05.webp', 'optimized/interior/interior_06.webp', 'optimized/interior/interior_07.webp', 'optimized/interior/interior_08.webp']
        },
        "BMW": {
            title: "BMW 7 Series 20 Years Later",
            description: "A pioneering project from the early era of generative AI. Showcased the ability to custom-design a vehicle concept and produce a complete video narrative, overcoming early technological constraints regarding visual consistency.",
            award: false,
            images: [
                'BMW/[공모전 영상] 양예원_050205_01071898606.mp4',
                'optimized/BMW/BMW_01.webp',
                'optimized/BMW/BMW_02.webp'
            ]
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
        },
        "Genesis Magma": {
            title: "Genesis Magma Concept",
            description: "A cinematic concept video for the Genesis Magma. Initial layout and dynamic framing compositions were planned using Vizcom, and the final high-quality motion sequences were generated utilizing Kling AI to capture the vehicle's aggressive styling.",
            award: false,
            images: ['genesis-magma/magma.mp4']
        },
        "Avante Full Change": {
            title: "Avante Full Change - Narrative Edit",
            description: "A promotional conceptual edit for the next-generation Avante (Elantra) full-change model. Pairs sleek automotive motion graphics with a trendy Japanese voiceover narration to craft a sensory and immersive viewing experience.",
            award: false,
            images: ['avante-fullchange/avante.mp4']
        },
        "Hanroro": {
            title: "Hanroro Character Art",
            description: "An artistic character rendering study inspired by the musical tone of Hanroro. Reference styles were curated from Pinterest, conceptualized with Grok, and detailed using Vizcom to blend mixed illustrational visual languages.",
            award: false,
            images: ['hanroro/hanroro.mp4']
        }
    };

    const lectureProjects = {
        "Tutoring & Lectures": {
            title: "Tutoring & Lectures",
            description: "Educational content and comprehensive guides on advanced design workflows.",
            award: false,
            images: [
                'optimized/과외 및 강의/lecture_01.webp', // 1.png
                'optimized/과외 및 강의/lecture_04.webp', // 2.png
                'optimized/과외 및 강의/lecture_05.webp', // 3.png
                'optimized/과외 및 강의/lecture_06.webp', // 4.png
                'optimized/과외 및 강의/lecture_07.webp', // 5.png
                'optimized/과외 및 강의/lecture_08.webp', // 6.png
                'optimized/과외 및 강의/lecture_09.webp', // 7.png
                'optimized/과외 및 강의/lecture_10.webp', // 8.png
                'optimized/과외 및 강의/lecture_11.webp', // 9.png
                'optimized/과외 및 강의/lecture_02.webp', // 10.png
                'optimized/과외 및 강의/lecture_03.webp'  // 11.png
            ]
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
    let isEditMode = false;

    // Edit Mode Toggle
    document.addEventListener('keydown', (e) => {
        // Prevent triggering if editing text
        if (e.target.tagName === 'INPUT' || e.target.isContentEditable) return;

        if (e.key === 'e' || e.key === 'E') {
            toggleEditMode();
        }
    });

    function toggleEditMode() {
        isEditMode = !isEditMode;
        document.body.classList.toggle('edit-mode', isEditMode);
        
        const cards = document.querySelectorAll('.project-card');
        const editableTexts = document.querySelectorAll('.project-name, .project-desc');
        
        cards.forEach(card => {
            card.draggable = isEditMode;
        });
        
        editableTexts.forEach(el => {
            el.contentEditable = isEditMode;
        });
    }

    // Initialize Projects
    function initProjects() {
        const featuredGrid = document.getElementById('featured-grid');
        const projectsGrid = document.getElementById('projects-grid');
        const lecturesGrid = document.getElementById('lectures-grid');

        const featuredProjects = {};
        const regularProjects = {};

        Object.keys(mainProjects).forEach(key => {
            if (mainProjects[key].featured) {
                featuredProjects[key] = mainProjects[key];
            } else {
                regularProjects[key] = mainProjects[key];
            }
        });

        if (featuredGrid) renderProjects(featuredProjects, featuredGrid);
        if (projectsGrid) renderProjects(regularProjects, projectsGrid);
        if (lecturesGrid) renderProjects(lectureProjects, lecturesGrid);
    }

    function renderProjects(projectData, gridElement) {
        Object.keys(projectData).forEach(projectKey => {
            const project = projectData[projectKey];
            const images = project.images;
            if (images.length === 0) return;

            // Use the first item as the thumbnail
            const thumbnailSrc = images[0];

            const card = document.createElement('div');
            card.className = `project-card reveal ${project.featured ? 'featured' : ''}`;
            
            let mediaHtml = '';
            if (thumbnailSrc.toLowerCase().includes('.mp4')) {
                mediaHtml = `<video src="${thumbnailSrc}" autoplay loop muted playsinline style="width: 100%; height: auto; display: block;"></video>`;
            } else {
                mediaHtml = `<img src="${thumbnailSrc}" alt="${project.title} project cover" loading="lazy">`;
            }

            const awardBadgeHtml = project.award ? `<div class="award-badge"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg> Award Winner</div>` : '';

            // Inner HTML structure for the card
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
            
            // Click event to open lightbox (disabled in edit mode)
            card.addEventListener('click', (e) => {
                if (isEditMode) return;
                openLightbox(projectKey, 0);
            });

            // Prevent editing clicks from bubbling to card drag
            const editableElements = card.querySelectorAll('.project-name, .project-desc');
            editableElements.forEach(el => {
                el.addEventListener('click', (e) => {
                    if (isEditMode) e.stopPropagation();
                });
            });

            // Drag and Drop Logic
            card.addEventListener('dragstart', handleDragStart);
            card.addEventListener('dragover', handleDragOver);
            card.addEventListener('dragenter', handleDragEnter);
            card.addEventListener('dragleave', handleDragLeave);
            card.addEventListener('drop', handleDrop);
            card.addEventListener('dragend', handleDragEnd);
            
            gridElement.appendChild(card);
        });
    }

    let draggedCard = null;

    function handleDragStart(e) {
        if (!isEditMode) {
            e.preventDefault();
            return;
        }
        draggedCard = this;
        e.dataTransfer.effectAllowed = 'move';
        this.classList.add('dragging');
    }

    function handleDragOver(e) {
        if (!isEditMode) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDragEnter(e) {
        if (!isEditMode) return;
        this.classList.add('over');
    }

    function handleDragLeave(e) {
        if (!isEditMode) return;
        this.classList.remove('over');
    }

    function handleDrop(e) {
        if (!isEditMode) return;
        e.stopPropagation();
        
        if (draggedCard !== this) {
            // Determine position to insert
            const container = this.parentNode;
            const rect = this.getBoundingClientRect();
            // In CSS columns, top-to-bottom logic isn't perfectly linear, but usually we just insert before/after
            const insertAfter = (e.clientY - rect.top) > (rect.height / 2);
            container.insertBefore(draggedCard, insertAfter ? this.nextSibling : this);
        }
        return false;
    }

    function handleDragEnd(e) {
        this.classList.remove('dragging');
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(c => c.classList.remove('over'));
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
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lightboxVideo.pause();
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxVideo.src = '';
        }, 150); // Wait for transition
    }

    function updateLightboxImage() {
        const project = allProjects[currentProject];
        const images = project.images;
        const imgSrc = images[currentIndex];
        
        const isVideo = imgSrc.toLowerCase().endsWith('.mp4');
        
        // Show loader and hide media before loading
        lightboxLoader.style.display = 'block';
        lightboxImg.classList.remove('loaded');
        lightboxVideo.classList.remove('loaded');
        
        if (isVideo) {
            lightboxImg.style.display = 'none';
            lightboxImg.src = '';
            lightboxVideo.style.display = 'block';
            lightboxVideo.src = imgSrc;
            
            // Handle video loading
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
            
            // Handle image loading
            if (lightboxImg.complete) {
                // Already cached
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

    // Event Listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });

    // Navigation by clicking the media itself
    lightboxImg.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });
    
    // For video, we only navigate if clicking outside controls area (top half)
    // but to keep it simple and not interfere with controls, let's just use buttons for video
    // or add a transparent overlay. Let's just do image for now as it's most common.

    // Keyboard navigation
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
        if (touchEndX < touchStartX - SWIPE_THRESHOLD) {
            showNext(); // Swipe left -> next
        }
        if (touchEndX > touchStartX + SWIPE_THRESHOLD) {
            showPrev(); // Swipe right -> prev
        }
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

        // Use requestAnimationFrame to ensure DOM is fully painted before observing
        requestAnimationFrame(() => {
            setTimeout(() => {
                document.querySelectorAll('.reveal').forEach((el) => {
                    observer.observe(el);
                });
            }, 100);
        });
    }

    // Run initialization
    initProjects();
    initScrollAnimations();
});
