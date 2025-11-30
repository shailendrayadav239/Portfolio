const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.innerHTML = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuButton.innerHTML = "☰";
      menuButton.setAttribute("aria-expanded", false);
    }
  });
});
const contactForm = document.getElementById("contact-form-id");
const messageDiv = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    messageDiv.textContent = "Please fill out all required fields.";
    messageDiv.style.color = "red";
  } else {
    messageDiv.textContent = "Thank you! I will get back to you soon.";
    messageDiv.style.color = "green";
    contactForm.reset();
  }
});
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / height) * 100;
  document.getElementById("scroll-bar").style.width = progress + "%";
});
