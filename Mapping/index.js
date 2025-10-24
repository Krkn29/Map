// Smooth fade-in effect for content when scrolled into view
document.addEventListener("DOMContentLoaded", () => {
  const fadeElems = document.querySelectorAll(".fade-in");

  const appearOnScroll = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  fadeElems.forEach(elem => appearOnScroll.observe(elem));

  // Display current year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // Button scrolls down to "About the Library"
  document.getElementById("learnMoreBtn").addEventListener("click", () => {
    document.querySelector(".text-section").scrollIntoView({ behavior: "smooth" });
  });
});
