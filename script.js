/* ===== MENU TOGGLE ===== */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('fa-xmark');
  menuIcon.classList.toggle('fa-bars');
  navbar.classList.toggle('active');
};

/* ===== Scroll Sections active link + Sticky navbar ===== */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');
let header = document.querySelector('header');

window.onscroll = () => {

  // sticky navbar
  header.classList.toggle('sticky', window.scrollY > 100);

  sections.forEach(sec => {

    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {

      navLinks.forEach(link => {
        link.classList.remove('active');
      });

      document
        .querySelector('header nav a[href*=' + id + ']')
        ?.classList.add('active');
    }
  });
};

/* ===== 🔥 CLOSE MENU WHEN CLICK NAVBAR LINK (MAIN FIX) ===== */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuIcon.classList.remove('fa-xmark');
    menuIcon.classList.add('fa-bars');
  });
});


/* ===== Typed.JS ===== */
var typed = new Typed('.multiple-text', {
  strings: ['Data Analyst', 'Robotics Enthusiast', 'Digital Marketer'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});
// ===== EmailJS =====
(function () {
  emailjs.init("vU8spTE_onnpQsrw5"); // Public Key
})();

const contactForm = document.querySelector("#contact-form");
const submitBtn = contactForm.querySelector('input[type="submit"]');

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // prevent multiple clicks
  submitBtn.disabled = true;
  submitBtn.value = "Sending...";

  emailjs.sendForm(
    "service_mddh6mj",      // Service ID
    "template_7cgoc71",     // Template ID
    this
  ).then(
    () => {
      // success
      submitBtn.value = "Message Sent ✓";
      contactForm.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.value = "Send Message";
      }, 3000);
    },
    (error) => {
      // error
      console.error(error);
      submitBtn.disabled = false;
      submitBtn.value = "Send Message";
      alert("Message not sent ❌ Please try again");
    }
  );
});



function showStatus(message, type) {
  const status = document.getElementById("form-status");
  status.innerText = message;
  status.className = `form-status ${type}`;

  setTimeout(() => {
    status.innerText = "";
    status.className = "form-status";
  }, 4000);
}
