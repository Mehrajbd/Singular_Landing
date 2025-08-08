// === AOS Initialization ===
document.addEventListener("DOMContentLoaded", () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }

  typeEffect(); 
});

// === Mobile Menu Toggle ===
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// === Contact Form Submission ===
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm && successMessage) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Show success message
    successMessage.classList.remove('hidden');

    // Clear form fields
    contactForm.reset();

    // Hide success message after 4 seconds
    setTimeout(() => {
      successMessage.classList.add('hidden');
    }, 4000);
  });
}

// === Typing Animation Effect in Hero Section ===
const words = [
  "Welcome To Singular",
  "Import from China with Confidence",
  "Smart Sourcing for Bangladeshi Businesses",
];

let typedText = document.getElementById("typedText");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  if (!typedText) return;

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typedText.textContent = currentWord.substring(0, charIndex--);
  } else {
    typedText.textContent = currentWord.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typingSpeed = 1500; // pause at full word
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typingSpeed = 300; // pause before next word
  } else {
    typingSpeed = isDeleting ? 50 : 100;
  }

  setTimeout(typeEffect, typingSpeed);
}
AOS.init();

      function openModal(id) {
        document.getElementById(id).classList.remove("hidden");
        document.getElementById(id).classList.add("flex");
      }

      function closeModal(id) {
        document.getElementById(id).classList.remove("flex");
        document.getElementById(id).classList.add("hidden");
      }