document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     Mobile Navigation Toggle
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinksList.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navLinksList.classList.remove('open');
      });
    });
  }

  /* ==========================================================================
     Scroll Spy: Highlight Active Navigation Link
     ========================================================================== */
  const sections = document.querySelectorAll('section, header');
  const navItems = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    let current = '';
    const scrollPosition = window.scrollY + 120; // offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id') || '';
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });

    // Sticky Navbar shadow on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
        navbar.style.padding = '8px 0';
      } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
        navbar.style.padding = '16px 0';
      }
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll(); // Run once on load

  /* ==========================================================================
     Skills Animation on Scroll
     ========================================================================== */
  const progressBars = document.querySelectorAll('.progress-bar');
  
  // Store target widths and set to 0 initially
  const targets = [];
  progressBars.forEach((bar, idx) => {
    targets[idx] = bar.style.width;
    bar.style.width = '0%';
  });

  const skillsSection = document.getElementById('skills');
  if (skillsSection && progressBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate each bar to its target width
          progressBars.forEach((bar, idx) => {
            setTimeout(() => {
              bar.style.width = targets[idx];
            }, idx * 100); // Staggered delay for sleek look
          });
          observer.unobserve(entry.target); // Run animation once
        }
      });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
  }

  /* ==========================================================================
     Contact Form Handling & Message Simulation
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Message... <i class="fa-solid fa-circle-notch fa-spin"></i>';
      }

      // Simulate API request delay
      setTimeout(() => {
        // Validation check
        if (nameInput.value.trim() && emailInput.value.trim() && subjectInput.value.trim() && messageInput.value.trim()) {
          // Success Response
          formMessage.className = 'form-alert success';
          formMessage.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message was submitted successfully.';
          
          // Reset form
          contactForm.reset();
        } else {
          // Error Response
          formMessage.className = 'form-alert error';
          formMessage.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Error. Please complete all fields.';
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        }
      }, 1500);
    });
  }

  /* ==========================================================================
     Certificate Preview Modal Behavior
     ========================================================================== */
  const certModal = document.getElementById('cert-modal');
  const certModalClose = document.getElementById('cert-modal-close');
  const certCards = document.querySelectorAll('.cert-card');

  const modalDesc = document.getElementById('modal-cert-desc');
  const modalIssuer = document.getElementById('modal-cert-issuer');
  const modalDate = document.getElementById('modal-cert-date');
  const modalId = document.getElementById('modal-cert-id');
  const modalBadge = document.getElementById('modal-cert-badge');

  if (certModal && certModalClose && certCards.length > 0) {
    certCards.forEach(card => {
      card.addEventListener('click', () => {
        const issuer = card.getAttribute('data-issuer') || '';
        const date = card.getAttribute('data-date') || '';
        const id = card.getAttribute('data-id') || '';
        const desc = card.getAttribute('data-desc') || '';
        const badge = card.getAttribute('data-badge') || '';

        if (modalDesc) modalDesc.textContent = desc;
        if (modalIssuer) modalIssuer.textContent = issuer;
        if (modalDate) modalDate.textContent = date;
        if (modalId) modalId.textContent = id;
        if (modalBadge) modalBadge.textContent = badge;

        certModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable page scrolling
      });
    });

    // Close Modal on Close Button Click
    certModalClose.addEventListener('click', (e) => {
      e.stopPropagation();
      certModal.classList.remove('active');
      document.body.style.overflow = ''; // Enable page scrolling
    });

    // Close Modal on Overlay Click
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        certModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

});
