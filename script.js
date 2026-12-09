// Portfolio interactions — plain JavaScript, no libraries.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backTop = document.getElementById("backTop");

  // Mobile navigation opens and closes when the menu button is clicked.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  // Close the mobile menu after choosing a section.
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => navObserver.observe(section));

  // Dark/light theme switch. The default theme is dark.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
  });

  // Reveal content gently as the visitor scrolls down.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  // Small typing animation in the hero introduction.
  const typingText = document.getElementById("typingText");
  const phrases = ["BCA 1st-Year Student", "Curious Learner", "Future Tech Professional"];
  let phraseIndex = 0, letterIndex = phrases[0].length, deleting = true;
  function typePhrase() {
    const current = phrases[phraseIndex];
    if (deleting) {
      letterIndex--;
      typingText.textContent = current.slice(0, Math.max(0, letterIndex));
      if (letterIndex <= 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
    } else {
      const next = phrases[phraseIndex];
      letterIndex++;
      typingText.textContent = next.slice(0, letterIndex);
      if (letterIndex >= next.length) { deleting = true; setTimeout(typePhrase, 1300); return; }
    }
    setTimeout(typePhrase, deleting ? 55 : 85);
  }
  setTimeout(typePhrase, 1600);

  // Show the back-to-top button after scrolling.
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("visible", window.scrollY > 450);
  });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate cards open a simple details preview.
  const modal = document.getElementById("certificateModal");
  const modalClose = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetails = document.getElementById("modalDetails");
  const modalUrl = document.getElementById("modalUrl");
  document.querySelectorAll(".certificate-preview").forEach(button => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.title;
      modalDetails.textContent = button.dataset.details;
      const url = button.dataset.url;
      modalUrl.hidden = !url;
      if (url) modalUrl.href = url;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  // Basic validation, then prepare an email in the visitor's email app.
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2 || !emailPattern.test(email) || subject.length < 2 || message.length < 10) {
      formNote.textContent = "Please enter a valid name, email, subject and message (at least 10 characters).";
      formNote.style.color = "#FF7A30";
      return;
    }

    // Replace this address with your own email address.
    const recipient = "your.email@example.com";
    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    formNote.textContent = "Your email app should open with the message ready. Nothing is sent to a website server.";
    formNote.style.color = "var(--accent2)";
    window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
