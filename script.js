/*
   InAmigos Foundation - Client-Side Interactivity Script
*/

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Header Navigation
  // ==========================================
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
    
    // Highlight current section in nav links
    highlightNavLink();
  });

  // ==========================================
  // 2. Mobile Menu Toggle
  // ==========================================
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ==========================================
  // 3. Smooth Scrolling Nav Active State Highlight
  // ==========================================
  const sections = document.querySelectorAll('section, header');
  
  function highlightNavLink() {
    let scrollPos = window.scrollY + 120; // offset for sticky header
    
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        const currentId = section.getAttribute('id');
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ==========================================
  // 4. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================
  // 5. Stat Counter Animations
  // ==========================================
  const statsSection = document.querySelector('.impact-banner');
  const counterElements = document.querySelectorAll('.counter');
  let countersStarted = false;

  function startCounters() {
    counterElements.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;
      const speed = 2000; // time in ms
      const increment = target / (speed / 16); // 60 FPS rough calculation
      
      const updateCount = () => {
        count += increment;
        if (count < target) {
          counter.innerText = Math.ceil(count) + suffix;
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target + suffix;
        }
      };
      
      updateCount();
    });
  }

  if (statsSection && counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          startCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    counterObserver.observe(statsSection);
  }

  // ==========================================
  // 6. Get Involved - Tab Switcher
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      // Update buttons
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Update panes
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.getAttribute('id') === targetTab) {
          pane.classList.add('active');
        }
      });
    });
  });

  // ==========================================
  // 7. Contact Form Handling & Validation
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic input retrieval
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      let isValid = true;

      // Reset border styles
      [nameInput, emailInput, messageInput].forEach(input => {
        input.style.borderColor = '';
      });

      // Verification checks
      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = 'red';
        isValid = false;
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailInput.style.borderColor = 'red';
        isValid = false;
      }

      if (!messageInput.value.trim()) {
        messageInput.style.borderColor = 'red';
        isValid = false;
      }

      if (isValid) {
        // Mock successful form submission
        showToast(`Thank you, ${nameInput.value.split(' ')[0]}! Your message has been sent successfully.`);
        contactForm.reset();
      }
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  function showToast(message) {
    const toastText = toast.querySelector('.toast-text');
    toastText.innerText = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // ==========================================
  // 8. Newsletter Form Submission (Footer)
  // ==========================================
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      if (emailInput && emailInput.value.trim() && validateEmail(emailInput.value)) {
        showToast("Success! You've subscribed to our newsletter updates.");
        emailInput.value = '';
      } else if (emailInput) {
        emailInput.style.borderColor = 'red';
        setTimeout(() => { emailInput.style.borderColor = ''; }, 2000);
      }
    });
  }

});
