   // Register ScrollTrigger
   gsap.registerPlugin(ScrollTrigger);

   // Splash Screen Animation
   const splashScreen = document.getElementById('splashScreen');
   const splashLogo = document.getElementById('splashLogo');
   const splashProgress = document.getElementById('splashProgress');
   const splashProgressBar = document.getElementById('splashProgressBar');
   let splashComplete = false;

   function initSplashScreen() {
       const tl = gsap.timeline({
           onComplete: () => {
               splashComplete = true;
               gsap.to(splashScreen, {
                   opacity: 0,
                   duration: 0.8,
                   ease: 'power2.inOut',
                   onComplete: () => {
                       splashScreen.style.display = 'none';
                       typeWriter();
                   }
               });
           }
       });

       tl.to(splashLogo, {
           opacity: 1,
           scale: 1,
           duration: 1,
           ease: 'power3.out'
       })
           .to(splashProgress, {
               opacity: 1,
               duration: 0.5
           }, '-=0.5')
           .to(splashProgressBar, {
               width: '100%',
               duration: 1.5,
               ease: 'power2.inOut'
           }, '-=0.3')
           .to({}, { duration: 0.3 });
   }

   if (document.readyState === 'loading') {
       document.addEventListener('DOMContentLoaded', () => {
           initSplashScreen();
       });
   } else {
       initSplashScreen();
   }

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