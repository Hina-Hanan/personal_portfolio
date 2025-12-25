// Starfield Animation with Cursor Parallax
(function() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let stars = [];
    let animationId;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createStars() {
        stars = [];
        // Reduced density - much fewer stars
        const density = prefersReducedMotion ? 0.0001 : 0.00015; // Significantly reduced
        const starCount = Math.floor(canvas.width * canvas.height * density);
        
        for (let i = 0; i < starCount; i++) {
            stars.push({
                baseX: Math.random() * canvas.width,
                baseY: Math.random() * canvas.height,
                size: Math.random() * 2 + 1, // 1-3px
                opacity: Math.random() * 0.55 + 0.35, // 0.35-0.9
                twinkleSpeed: Math.random() * 1500 + 900, // 900-2400ms
                twinklePhase: Math.random() * Math.PI * 2,
                parallaxSpeed: Math.random() * 0.3 + 0.1 // Different parallax speeds for depth
            });
        }
    }
    
    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Smooth interpolation for mouse position
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        
        // Calculate center offset
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const offsetX = (mouseX - centerX) / centerX;
        const offsetY = (mouseY - centerY) / centerY;
        
        stars.forEach(star => {
            // Parallax movement based on cursor position
            const parallaxX = offsetX * star.parallaxSpeed * 30;
            const parallaxY = offsetY * star.parallaxSpeed * 30;
            
            const x = star.baseX + parallaxX;
            const y = star.baseY + parallaxY;
            
            let currentOpacity = star.opacity;
            
            // Subtle twinkle effect (only if motion is allowed)
            if (!prefersReducedMotion) {
                const twinkle = Math.sin(Date.now() / star.twinkleSpeed + star.twinklePhase) * 0.1;
                currentOpacity = Math.max(0.2, Math.min(0.9, star.opacity + twinkle));
            }
            
            ctx.beginPath();
            ctx.arc(x, y, star.size / 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(242, 245, 250, ${currentOpacity})`;
            ctx.fill();
        });
    }
    
    function animate() {
        drawStars();
        if (!prefersReducedMotion) {
            animationId = requestAnimationFrame(animate);
        }
    }
    
    // Mouse move handler
    function handleMouseMove(e) {
        if (prefersReducedMotion) return;
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    }
    
    // Mouse leave handler - return to center
    function handleMouseLeave() {
        if (prefersReducedMotion) return;
        targetMouseX = window.innerWidth / 2;
        targetMouseY = window.innerHeight / 2;
    }
    
    function init() {
        resizeCanvas();
        createStars();
        
        // Initialize mouse position to center
        targetMouseX = window.innerWidth / 2;
        targetMouseY = window.innerHeight / 2;
        mouseX = targetMouseX;
        mouseY = targetMouseY;
        
        // Add mouse event listeners
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
        
        if (prefersReducedMotion) {
            // Static stars for reduced motion
            drawStars();
        } else {
            animate();
        }
    }
    
    // Initialize
    window.addEventListener('resize', () => {
        resizeCanvas();
        createStars();
        if (!prefersReducedMotion) {
            cancelAnimationFrame(animationId);
            animate();
        } else {
            drawStars();
        }
    });
    
    init();
})();

// Hero Elements Parallax Effect
(function() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    
    const hero = document.querySelector('.hero');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroActions = document.querySelector('.hero-actions');
    
    if (!hero) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    
    function handleMouseMove(e) {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    }
    
    function handleMouseLeave() {
        targetMouseX = window.innerWidth / 2;
        targetMouseY = window.innerHeight / 2;
    }
    
    function animate() {
        // Smooth interpolation
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        
        // Calculate center offset
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const offsetX = (mouseX - centerX) / centerX;
        const offsetY = (mouseY - centerY) / centerY;
        
        // Apply parallax with different intensities for depth
        if (heroTitle) {
            const translateX = offsetX * 15;
            const translateY = offsetY * 15;
            heroTitle.style.transform = `translate(${translateX}px, ${translateY}px)`;
        }
        
        if (heroSubtitle) {
            const translateX = offsetX * 8;
            const translateY = offsetY * 8;
            heroSubtitle.style.transform = `translate(${translateX}px, ${translateY}px)`;
        }
        
        if (heroActions) {
            const translateX = offsetX * 10;
            const translateY = offsetY * 10;
            heroActions.style.transform = `translate(${translateX}px, ${translateY}px)`;
        }
        
        requestAnimationFrame(animate);
    }
    
    // Initialize
    targetMouseX = window.innerWidth / 2;
    targetMouseY = window.innerHeight / 2;
    mouseX = targetMouseX;
    mouseY = targetMouseY;
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    animate();
})();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

