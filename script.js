/**
 * Vivek Solipeta - Portfolio Interactive Script
 * Fully optimized, zero-dependency, high-performance interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  initScrollProgress();
  initCustomCursor();
  initBackgroundParticles();
  initTypewriter();
  initCardSpotlight();
  initScrollReveal();
  initMobileMenu();
  initContactForm();
});

/* ==========================================================================
   1. Scroll Progress Bar & Sticky Header
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.querySelector('.portfolio-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scroll progress indicator
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Sticky header shrink
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Update active nav link on scroll
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150; // offset for header height
      const sectionHeight = section.clientHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }, { passive: true });
}

/* ==========================================================================
   2. Custom Neon Glow Cursor (with Spring Trailing Lerp)
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const dot = document.getElementById('custom-cursor-dot');
  
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0; // Current mouse coordinates
  let cursorX = 0, cursorY = 0; // Outer circle coordinates (lagging behind)

  // Track real mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Position the dot immediately
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  }, { passive: true });

  // Interpolation loop for the outer cursor ring (creates a premium fluid trail)
  function updateCursor() {
    const lerpFactor = 0.15; // Speed of the follower ring (lower is smoother/laggier)
    
    cursorX += (mouseX - cursorX) * lerpFactor;
    cursorY += (mouseY - cursorY) * lerpFactor;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(updateCursor);
  }
  requestAnimationFrame(updateCursor);

  // Hover states expansion
  const hoverables = document.querySelectorAll('a, button, input, textarea, .social-btn, .haptic-tap');
  hoverables.forEach(elem => {
    elem.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    elem.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

/* ==========================================================================
   3. Interactive Particle Network Canvas
   ========================================================================== */
function initBackgroundParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let animationFrameId;

  // Configuration settings
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 35 : 85;
  const connectionDistance = 115;
  const mouseInfluenceRadius = 150;

  let mouse = {
    x: null,
    y: null,
    radius: mouseInfluenceRadius
  };

  // Track mouse coordinates over fixed canvas viewport
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Handle window resizing
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle constructor
  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 2 + 1; // particle dot radius
      this.baseSpeedX = (Math.random() - 0.5) * 0.7;
      this.baseSpeedY = (Math.random() - 0.5) * 0.7;
      this.speedX = this.baseSpeedX;
      this.speedY = this.baseSpeedY;
    }

    draw() {
      ctx.fillStyle = 'rgba(6, 182, 212, 0.45)'; // Neon cyan
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }

    update() {
      // Bouncing / Wrapping boundary collision
      if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
      if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

      // Mouse magnetism pull (Aegis peer node routing pull simulation)
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist < mouseInfluenceRadius) {
          // Pull particle gently towards mouse
          const force = (mouseInfluenceRadius - dist) / mouseInfluenceRadius;
          this.speedX = this.baseSpeedX + (dx / dist) * force * 0.8;
          this.speedY = this.baseSpeedY + (dy / dist) * force * 0.8;
        } else {
          // Restore original speed vector
          this.speedX += (this.baseSpeedX - this.speedX) * 0.05;
          this.speedY += (this.baseSpeedY - this.speedY) * 0.05;
        }
      } else {
        // Restore original speed vector
        this.speedX += (this.baseSpeedX - this.speedX) * 0.05;
        this.speedY += (this.baseSpeedY - this.speedY) * 0.05;
      }

      this.x += this.speedX;
      this.y += this.speedY;

      this.draw();
    }
  }

  // Populate network particles
  function initParticles() {
    particlesArray = [];
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      particlesArray.push(new Particle(x, y));
    }
  }

  // Draw node lines connection network
  function connectParticles() {
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a + 1; b < particlesArray.length; b++) {
        const dx = particlesArray[a].x - particlesArray[b].x;
        const dy = particlesArray[a].y - particlesArray[b].y;
        const distance = Math.hypot(dx, dy);

        if (distance < connectionDistance) {
          // Connect links. Highlight connection opacity based on distance
          const alpha = (1 - (distance / connectionDistance)) * 0.15;
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`; // Neon Indigo line
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }

      // Draw connection lines to mouse pointer
      if (mouse.x !== null && mouse.y !== null) {
        const dx = particlesArray[a].x - mouse.x;
        const dy = particlesArray[a].y - mouse.y;
        const distance = Math.hypot(dx, dy);

        if (distance < connectionDistance * 1.2) {
          const alpha = (1 - (distance / (connectionDistance * 1.2))) * 0.25;
          ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; // Neon Cyan pointer bridge
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation cycle loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connectParticles();
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   4. Typewriter Typing Headline Animation
   ========================================================================== */
function initTypewriter() {
  const textElement = document.getElementById('typewriter-text');
  if (!textElement) return;

  const titles = [
    "Playwright Test Suites.",
    "TypeScript Automation Pipelines.",
    "Robust E2E Validation.",
    "Quality Assurance Solutions."
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100; // time in ms per letter typed

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      // Remove characters
      textElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster delete speed
    } else {
      // Add characters
      textElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // default typing speed
    }

    // Word completely typed out, pause before deleting
    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typingSpeed = 2000; // stay visible for 2 seconds
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length; // cycle next word
      typingSpeed = 400; // pause before next typing cycles
    }

    setTimeout(type, typingSpeed);
  }

  // Start typewriter loop
  setTimeout(type, 1000);
}

/* ==========================================================================
   5. Interactive Spotlight hover effect
   ========================================================================== */
function initCardSpotlight() {
  const cards = document.querySelectorAll('.glass-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Pass coordinates to CSS custom properties
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }, { passive: true });
  });
}

/* ==========================================================================
   6. Viewport Scroll Reveal animations
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target); // Trigger reveal only once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(elem => observer.observe(elem));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(elem => elem.classList.add('revealed'));
  }
}

/* ==========================================================================
   7. Mobile Navigation Toggle Menu
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle-btn');
  const navLinks = document.getElementById('portfolio-nav-links');
  
  if (!menuBtn || !navLinks) return;

  const menuIcon = menuBtn.querySelector('i');

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    
    // Update menu toggle button icon
    if (isOpen) {
      menuIcon.setAttribute('data-lucide', 'x');
    } else {
      menuIcon.setAttribute('data-lucide', 'menu');
    }

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  });

  // Close nav drawer on click of links
  const links = navLinks.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuIcon.setAttribute('data-lucide', 'menu');
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });
  });
}

/* ==========================================================================
   8. Contact Form Mock Handler
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successAlert = document.getElementById('form-success-alert');

  if (!form || !successAlert) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Grab form values
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;

    if (!name || !email || !message) return;

    // Simulate encrypted transmission sending
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Encrypting Payload <i data-lucide="shield" class="pulse-icon"></i>';
    
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    setTimeout(() => {
      submitBtn.innerHTML = 'Establishing Relay Connection...';
      
      setTimeout(() => {
        // Successful mock upload
        form.style.display = 'none';
        
        // Generate random mock transaction hex string
        const mockHex = Array.from({length: 16}, () => 
          Math.floor(Math.random()*16).toString(16).toUpperCase()
        ).join('');
        
        successAlert.innerHTML = `
          <i data-lucide="shield-check" class="color-emerald" style="width: 24px; height: 24px;"></i>
          <div>
            <div style="font-weight: 700; color: #fff; margin-bottom: 4px;">SECURE RELAY COMPLETED</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">
              Payload transmitted successfully via P2P relay node.<br>
              Transaction hash: <span class="color-cyan" style="word-break: break-all;">0x${mockHex}</span>
            </div>
          </div>
        `;
        successAlert.style.display = 'flex';
        
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }, 1500);

    }, 1200);
  });
}
