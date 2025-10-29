// JavaScript for Sophia Williams Portfolio

// Mobile menu toggle function
function menuToggle() {
  const menu = document.getElementById('menu');
  const ulMenu = document.getElementById('ulMenu');
  
  if (menu.classList.contains('h-0')) {
    menu.classList.remove('h-0');
    menu.classList.add('h-48');
    ulMenu.classList.remove('opacity-0');
    ulMenu.classList.add('opacity-100');
  } else {
    menu.classList.remove('h-48');
    menu.classList.add('h-0');
    ulMenu.classList.remove('opacity-100');
    ulMenu.classList.add('opacity-0');
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Fade in body content
  document.body.classList.remove('opacity-0');
  
  // Initialize Fancybox with custom options
  Fancybox.bind("[data-fancybox]", {
    // Custom options
    Thumbs: {
      autoStart: false,
    },
    Toolbar: {
      display: {
        left: [],
        middle: [],
        right: ["close"],
      },
    },
  });
  
  // Add smooth scrolling for anchor links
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
  
  // Add loading animation for images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    if (img.complete) {
      img.classList.remove('opacity-0');
    } else {
      img.addEventListener('load', function() {
        this.classList.remove('opacity-0');
      });
    }
  });
  
  // Add scroll effect for header
  let lastScrollTop = 0;
  const header = document.querySelector('header');
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Add keyboard navigation for accessibility
  document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
      const menu = document.getElementById('menu');
      if (!menu.classList.contains('h-0')) {
        menuToggle();
      }
    }
  });
});

// Handle page transitions
window.addEventListener('beforeunload', function() {
  document.body.classList.add('opacity-0');
});