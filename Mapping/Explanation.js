document.addEventListener("DOMContentLoaded", () => {
    // --- Typing effect ---
    const text = "The Library's History";
    const typedText = document.getElementById("typedText");
    let index = 0;
  
    function typeEffect() {
      if (index < text.length) {
        typedText.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
      }
    }
  
    typeEffect();
  
    // --- Header color change on scroll ---
    const header = document.getElementById("mainHeader");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  
    // --- Auto update footer year ---
    document.getElementById("year").textContent = new Date().getFullYear();
  });
  