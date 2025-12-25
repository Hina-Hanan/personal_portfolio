// Projects Page Interactions - Pop-up Scroll Animation & Filtering

(function() {
    const projectsContainer = document.querySelector('.projects-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';
    let observer;

    // Intersection Observer for pop-up animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    function initObserver() {
        observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting && !entry.target.classList.contains('hidden')) {
                    // Add delay for staggered effect
                    setTimeout(() => {
                        entry.target.classList.add('popup-visible');
                    }, index * 100);
                }
            });
        }, observerOptions);

        // Observe all visible project sections
        document.querySelectorAll('.project-section:not(.hidden)').forEach(section => {
            observer.observe(section);
        });
    }

    // Filter function
    function filterProjects(category) {
        currentFilter = category;
        const projects = document.querySelectorAll('.project-section');
        
        projects.forEach((project, index) => {
            const projectCategory = project.getAttribute('data-category');
            const isMain = project.getAttribute('data-main') === 'true';
            
            // Show all main projects when "all" is selected
            if (category === 'all') {
                if (isMain) {
                    project.classList.remove('hidden');
                    project.classList.remove('popup-visible');
                    // Re-observe for animation
                    setTimeout(() => {
                        if (observer) observer.observe(project);
                    }, 50);
                } else {
                    project.classList.add('hidden');
                    if (observer) observer.unobserve(project);
                }
            } else {
                // Show projects matching the selected category
                if (projectCategory === category) {
                    project.classList.remove('hidden');
                    project.classList.remove('popup-visible');
                    // Re-observe for animation
                    setTimeout(() => {
                        if (observer) observer.observe(project);
                    }, 50);
                } else {
                    project.classList.add('hidden');
                    if (observer) observer.unobserve(project);
                }
            }
        });

        // Update active button
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Filter button event listeners
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            filterProjects(filter);
        });
    });

    // Initialize observer
    initObserver();

    // Handle project title clicks - open project URLs in new tab
    document.querySelectorAll('.project-title').forEach(title => {
        title.addEventListener('click', function(e) {
            const url = this.getAttribute('href') || this.getAttribute('data-project-url');
            
            // Only navigate if URL is provided and not just "#"
            if (url && url !== '#' && url.trim() !== '') {
                e.preventDefault();
                // Open in new tab
                window.open(url, '_blank', 'noopener,noreferrer');
            } else {
                // Prevent default if no URL is set
                e.preventDefault();
            }
        });
    });
})();

