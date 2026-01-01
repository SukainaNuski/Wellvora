function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}
function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  const input = document.querySelector('.newsletter-input');
  if (form && input) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = input.value.trim();
      if (validateEmail(email)) {
        let subscribers = localStorage.getItem('newsletter_subscribers');
        if (subscribers) {
          subscribers = JSON.parse(subscribers);
        } else {
          subscribers = [];
        }
        if (!subscribers.includes(email)) {
          subscribers.push(email);
          localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
          showNotification('Thank you for subscribing!', 'success');
          input.value = '';
        } else {
          showNotification('You are already subscribed!', 'info');
        }
      } else {
        showNotification('Please enter a valid email address.', 'error');
      }
    });
  }
}
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
function showNotification(message, type) {
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  const notification = document.createElement('div');
  notification.className = 'notification notification-' + type;
  notification.textContent = message;
  let bgColor = '#2196F3';
  if (type === 'success') {
    bgColor = '#4CAF50';
  } else if (type === 'error') {
    bgColor = '#D32F2F';
  }
  notification.style.position = 'fixed';
  notification.style.top = '100px';
  notification.style.right = '20px';
  notification.style.backgroundColor = bgColor;
  notification.style.color = 'white';
  notification.style.padding = '15px 25px';
  notification.style.borderRadius = '8px';
  notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
  notification.style.zIndex = '3000';
  notification.style.fontWeight = '500';
  document.body.appendChild(notification);
  setTimeout(function () {
    notification.remove();
  }, 3000);
}
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.card, .feature-box, .recipe-card');
  function revealOnScroll() {
    revealElements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 100) {
        element.classList.add('fade-in');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
}
function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}
function getCurrentDayIndex() {
  return new Date().getDay();
}
function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
}
function getFromLocalStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    if (item) {
      return JSON.parse(item);
    } else {
      return defaultValue;
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
}
document.addEventListener('DOMContentLoaded', function () {
  initMobileMenu();
  setActiveNavLink();
  initNewsletterForm();
  initScrollReveal();
});

