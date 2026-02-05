   // Register ScrollTrigger
   gsap.registerPlugin(ScrollTrigger);

   // Splash Screen Animation
   const splashScreen = document.getElementById('splashScreen');
   const splashLogo = document.getElementById('splashLogo');
   const splashProgress = document.getElementById('splashProgress');
   const splashProgressBar = document.getElementById('splashProgressBar');
   let splashComplete = false;

   function initSplashScreen() {
       // Check if dark mode was previously enabled
       const wasDarkMode = localStorage.getItem('darkMode') === 'true';
       if (wasDarkMode) {
           splashScreen.classList.add('dark-splash');
       }

       const tl = gsap.timeline({
           onComplete: () => {
               splashComplete = true;
               // Fade out splash screen
               gsap.to(splashScreen, {
                   opacity: 0,
                   duration: 0.8,
                   ease: 'power2.inOut',
                   onComplete: () => {
                       splashScreen.style.display = 'none';
                       // Start typewriter after splash
                       typeWriter();
                   }
               });
           }
       });

       // Logo fade in and scale
       tl.to(splashLogo, {
           opacity: 1,
           scale: 1,
           duration: 1,
           ease: 'power3.out'
       })
           // Progress bar fade in
           .to(splashProgress, {
               opacity: 1,
               duration: 0.5
           }, '-=0.5')
           // Progress bar fill
           .to(splashProgressBar, {
               width: '100%',
               duration: 1.5,
               ease: 'power2.inOut'
           }, '-=0.3')
           // Hold for a moment
           .to({}, { duration: 0.3 });
   }

   // Custom Cursor
   const cursorRing = document.getElementById('cursorRing');
   const cursorDot = document.getElementById('cursorDot');
   let mouseX = 0, mouseY = 0;
   let ringX = 0, ringY = 0;
   let dotX = 0, dotY = 0;
   let isMoving = false;
   let moveTimeout;

   function initCustomCursor() {
       // Check for touch device
       if (window.matchMedia('(pointer: coarse)').matches) {
           cursorRing.style.display = 'none';
           cursorDot.style.display = 'none';
           document.body.style.cursor = 'auto';
           return;
       }

       document.addEventListener('mousemove', (e) => {
           mouseX = e.clientX;
           mouseY = e.clientY;
           isMoving = true;

           clearTimeout(moveTimeout);
           moveTimeout = setTimeout(() => {
               isMoving = false;
           }, 100);
       });

       // Smooth cursor animation loop
       function animateCursor() {
           // Dot follows mouse directly with slight easing
           dotX += (mouseX - dotX) * 0.2;
           dotY += (mouseY - dotY) * 0.2;

           // Ring follows with more lag for smooth feel
           ringX += (mouseX - ringX) * 0.1;
           ringY += (mouseY - ringY) * 0.1;

           cursorDot.style.left = dotX + 'px';
           cursorDot.style.top = dotY + 'px';
           cursorRing.style.left = ringX + 'px';
           cursorRing.style.top = ringY + 'px';

           requestAnimationFrame(animateCursor);
       }
       animateCursor();

       // Hover effects for interactive elements
       const interactiveElements = document.querySelectorAll('a, button, input, textarea, [role="button"], .project-card, .glass-card');

       interactiveElements.forEach(el => {
           el.addEventListener('mouseenter', () => {
               cursorRing.classList.add('hover');
               cursorDot.classList.add('hover');
           });

           el.addEventListener('mouseleave', () => {
               cursorRing.classList.remove('hover');
               cursorDot.classList.remove('hover');
           });
       });
   }

   // Initialize splash and cursor when DOM is ready
   if (document.readyState === 'loading') {
       document.addEventListener('DOMContentLoaded', () => {
           initSplashScreen();
           initCustomCursor();
       });
   } else {
       initSplashScreen();
       initCustomCursor();
   }

   // Dark Mode Toggle
   const darkModeToggle = document.getElementById('darkModeToggle');
   const sunIcon = document.getElementById('sunIcon');
   const moonIcon = document.getElementById('moonIcon');
   const heroGlow = document.getElementById('heroGlow');
   const scanlines = document.querySelector('.scanlines');
   let isDarkMode = localStorage.getItem('darkMode') === 'true';

   // Apply dark mode if previously set
   if (isDarkMode) {
       document.body.classList.add('dark-mode');
       sunIcon.classList.add('hidden');
       moonIcon.classList.remove('hidden');
       heroGlow.classList.add('active');
       scanlines.classList.add('active');
   }

   // Create particles
   function createParticles() {
       const particlesContainer = document.getElementById('particles');
       particlesContainer.innerHTML = '';
       for (let i = 0; i < 50; i++) {
           const particle = document.createElement('div');
           particle.className = 'particle';
           particle.style.left = Math.random() * 100 + '%';
           particle.style.animationDelay = Math.random() * 10 + 's';
           particle.style.animationDuration = (10 + Math.random() * 10) + 's';
           particlesContainer.appendChild(particle);
       }
   }

   if (isDarkMode) createParticles();

   darkModeToggle.addEventListener('click', () => {
       isDarkMode = !isDarkMode;
       localStorage.setItem('darkMode', isDarkMode);
       document.body.classList.toggle('dark-mode');

       if (isDarkMode) {
           sunIcon.classList.add('hidden');
           moonIcon.classList.remove('hidden');
           heroGlow.classList.add('active');
           scanlines.classList.add('active');
           createParticles();

           gsap.to('.tech-line', {
               stroke: '#ccff00',
               duration: 0.8,
               ease: 'power2.out'
           });
       } else {
           sunIcon.classList.remove('hidden');
           moonIcon.classList.add('hidden');
           heroGlow.classList.remove('active');
           scanlines.classList.remove('active');
           document.getElementById('particles').innerHTML = '';

           gsap.to('.tech-line', {
               stroke: '#1e293b',
               duration: 0.8,
               ease: 'power2.out'
           });
       }
   });

   // Menu Toggle
   const menuBtn = document.getElementById('menuBtn');
   const menuOverlay = document.getElementById('menuOverlay');
   const menuIcon = document.getElementById('menuIcon');
   let isMenuOpen = false;

   menuBtn.addEventListener('click', () => {
       isMenuOpen = !isMenuOpen;
       menuOverlay.classList.toggle('active');

       if (isMenuOpen) {
           menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
           gsap.to('.menu-item', {
               opacity: 1,
               y: 0,
               duration: 0.8,
               stagger: 0.1,
               ease: 'power3.out',
               delay: 0.3
           });
       } else {
           menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
           gsap.to('.menu-item', {
               opacity: 0,
               y: 10,
               duration: 0.3
           });
       }
   });

   // Close menu on link click
   document.querySelectorAll('.menu-item').forEach(item => {
       item.addEventListener('click', () => {
           isMenuOpen = false;
           menuOverlay.classList.remove('active');
           menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
       });
   });

   // Typewriter Effect
   const phrases = ['Software Engineer', 'Java Developer'];
   let phraseIndex = 0;
   let charIndex = 0;
   let isDeleting = false;
   const typewriterElement = document.getElementById('typewriter');

   function typeWriter() {
       // Don't start until splash is complete
       if (!splashComplete) return;

       const currentPhrase = phrases[phraseIndex];

       if (isDeleting) {
           typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
           charIndex--;
       } else {
           typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
           charIndex++;
       }

       let typeSpeed = isDeleting ? 50 : 100;

       if (!isDeleting && charIndex === currentPhrase.length) {
           typeSpeed = 2000;
           isDeleting = true;
       } else if (isDeleting && charIndex === 0) {
           isDeleting = false;
           phraseIndex = (phraseIndex + 1) % phrases.length;
           typeSpeed = 500;
       }

       setTimeout(typeWriter, typeSpeed);
   }

   // Animate skill bars on scroll
   const skillBars = document.querySelectorAll('.skill-fill');
   skillBars.forEach(bar => {
       const width = bar.getAttribute('data-width');
       gsap.to(bar, {
           width: width,
           duration: 1.5,
           ease: 'power2.out',
           scrollTrigger: {
               trigger: bar,
               start: 'top 80%',
               toggleActions: 'play none none reverse'
           }
       });
   });

   // Animate experience items
   gsap.utils.toArray('.experience-item').forEach((item, i) => {
       gsap.from(item, {
           opacity: 0,
           x: -50,
           duration: 0.8,
           delay: i * 0.2,
           scrollTrigger: {
               trigger: item,
               start: 'top 85%'
           }
       });
   });

   // Parallax effect
   document.addEventListener('mousemove', (e) => {
       const x = (e.clientX / window.innerWidth - 0.5) * 20;
       const y = (e.clientY / window.innerHeight - 0.5) * 20;

       gsap.to('#techLines', {
           x: -x * 0.5,
           y: -y * 0.5,
           duration: 1,
           ease: 'power2.out'
       });

       if (isDarkMode) {
           gsap.to('.particle', {
               x: x * 0.2,
               duration: 1,
               ease: 'power2.out'
           });
       }
   });

   // Smooth scroll
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
       anchor.addEventListener('click', function (e) {
           e.preventDefault();
           const target = document.querySelector(this.getAttribute('href'));
           if (target) {
               target.scrollIntoView({ behavior: 'smooth', block: 'start' });
           }
       });
   });

   // Profile image error handling
   document.getElementById('profileImage').addEventListener('error', function () {
       this.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop';
   });

   // Add scroll-based animations for dark mode elements
   ScrollTrigger.create({
       trigger: '#about',
       start: 'top center',
       onEnter: () => {
           if (isDarkMode) {
               gsap.to('.code-block', {
                   boxShadow: '0 0 30px rgba(204, 255, 0, 0.2)',
                   duration: 0.5
               });
           }
       }
   });