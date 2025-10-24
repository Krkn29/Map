// Highlight active link dynamically
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Change header style when scrolling
window.addEventListener("scroll", () => {
  const header = document.getElementById("mainHeader");
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#660000";
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
  } else {
    header.style.backgroundColor = "#800000";
    header.style.boxShadow = "none";
  }
});

// Fade-in animation for sections
const sections = document.querySelectorAll("h3, p, .image-section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});
