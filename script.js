// =========================================
// DARK/LIGHT MODE TOGGLE
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// 1. Check local storage on page load
const currentTheme = localStorage.getItem('theme');
if (currentTheme !== 'light') {
  document.body.setAttribute('data-theme', 'dark');
  themeIcon.classList.replace('fa-moon', 'fa-sun'); 
}

// 2. Toggle logic on click
themeToggleBtn.addEventListener('click', () => {
  if (document.body.getAttribute('data-theme') === 'dark') {
    // Switch to Light Mode
    document.body.removeAttribute('data-theme');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  } else {
    // Switch to Dark Mode
    document.body.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  }
});
// =========================================
// NAVBAR SCROLLSPY (Dynamic Active Links)
// =========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  // Loop through each section to check its position
  sections.forEach((section) => {
    // We subtract 150 to account for your fixed navbar height
    const sectionTop = section.offsetTop - 150; 
    const sectionHeight = section.clientHeight;

    // If we have scrolled past the top of the section, we are "in" it
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  // Loop through nav links and update the active class
  navLinks.forEach((link) => {
    link.classList.remove("active"); // Remove the blue pill from everyone
    
    // If the link's href matches the current section's ID, give it the blue pill
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// =========================================
// SCROLL REVEAL ANIMATIONS
// =========================================

// Select all elements with the 'reveal' class
const revealElements = document.querySelectorAll('.reveal');

// Set up the Intersection Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15 // Triggers when 15% of the element enters the viewport
};

const scrollObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add active class to fade in
      entry.target.classList.add('active');
    } else {
      // Remove active class to fade out when scrolling away
      entry.target.classList.remove('active');
    }
  });
}, observerOptions);

// Start observing all reveal elements
revealElements.forEach(el => {
  scrollObserver.observe(el);
});
// =========================================
// WHATSAPP CONTACT FORM INTEGRATION
// =========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    // 1. Prevent the default form submission (stops page reload)
    e.preventDefault(); 

    // 2. Get the values from the input fields
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // 3. Format the message clearly for WhatsApp (* makes text bold)
    const whatsappText = `*New Portfolio Inquiry* \n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* \n${message}`;

    // 4. Encode the text so it works safely in a URL link
    const encodedText = encodeURIComponent(whatsappText);

    // 5. Your WhatsApp Number
    const phoneNumber = '923328847147';

    // 6. Create the WhatsApp API link
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    // 7. Open the link in a new tab
    window.open(whatsappURL, '_blank');
  });
}

// =========================================
// FOOTER INTERACTIVITY (Clock & Copy Email)
// =========================================

// 2. Copy Email to Clipboard Feature
function copyEmail() {
  const email = "muhammadhassan.lap@gmail.com"; // Updated to real email
  const emailTextElement = document.getElementById('email-text');
  const copyIcon = document.getElementById('copy-icon');

  navigator.clipboard.writeText(email).then(() => {
    // Temporarily change text and icon to show success
    const originalText = emailTextElement.textContent;
    emailTextElement.textContent = "Copied!";
    emailTextElement.classList.replace('text-muted', 'text-success');
    copyIcon.classList.replace('fa-copy', 'fa-check');
    copyIcon.classList.replace('text-primary', 'text-success');

    // Reset back to normal after 2 seconds
    setTimeout(() => {
      emailTextElement.textContent = originalText;
      emailTextElement.classList.replace('text-success', 'text-muted');
      copyIcon.classList.replace('fa-check', 'fa-copy');
      copyIcon.classList.replace('text-success', 'text-primary');
    }, 2000);
  });
}

// =========================================
// BACK TO TOP VISIBILITY
// =========================================
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
}

// =========================================
// ULTRA MODERN DYNAMIC TEXT ANIMATION
// =========================================
function initTypewriterAnimation(elementId, words, interval) {
  const el = document.getElementById(elementId);
  if (!el) return;

  let wordIndex = 0;

  function animateWord(word) {
    el.innerHTML = ''; // Clear current word
    
    // Create span for each character
    const chars = word.split('');
    const spans = chars.map((char, i) => {
      const span = document.createElement('span');
      span.innerHTML = char === ' ' ? '&nbsp;' : char; 
      span.className = 'char-anim-span char-anim-out-right';
      span.style.transitionDelay = `${i * 0.05}s`;
      el.appendChild(span);
      return span;
    });

    // Force reflow
    void el.offsetWidth;

    // Trigger slide in from right
    spans.forEach(span => {
      span.classList.remove('char-anim-out-right');
      span.classList.add('char-anim-in');
    });

    // Prepare to slide out to the left before the next word
    setTimeout(() => {
      spans.forEach((span, i) => {
        span.style.transitionDelay = `${i * 0.03}s`;
        span.classList.remove('char-anim-in');
        span.classList.add('char-anim-out-left');
      });
    }, interval - 600);
  }

  // Initial call
  animateWord(words[wordIndex]);

  // Loop
  setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    animateWord(words[wordIndex]);
  }, interval);
}

// Start Frontend Animation
const frontendWords = ["React.js", "UI/UX Design", "Bootstrap 5", "JavaScript", "HTML/CSS"];
initTypewriterAnimation('anim-frontend', frontendWords, 3000);

// Start Backend Animation
const backendWords = ["MySQL", "PHP", "MERN Stack", "Node.js", "Express.js"];
initTypewriterAnimation('anim-backend', backendWords, 2800);
