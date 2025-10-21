// Hero and cards animation
document.addEventListener("DOMContentLoaded", () => {
    const heroText = document.querySelector(".glow-text");
    heroText.style.opacity = 0;
    setTimeout(() => {
      heroText.style.transition = "opacity 1.5s ease-in-out";
      heroText.style.opacity = 1;
    }, 300);
  
    document.querySelectorAll(".card").forEach((card, i) => {
      setTimeout(() => {
        card.style.opacity = 0;
        card.style.transform = "translateY(30px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.8s, transform 0.8s";
          card.style.opacity = 1;
          card.style.transform = "translateY(0)";
        }, 300 * i);
      }, 500);
    });
  });
  
  // Form popup handling
  const form = document.getElementById("contactForm");
  const popup = document.getElementById("popup");
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { 'Accept': 'application/json' }
    });
  
    if (response.ok) {
      popup.classList.add("show");
      setTimeout(() => popup.classList.remove("show"), 4000);
      form.reset();
    }
  });
  
 
