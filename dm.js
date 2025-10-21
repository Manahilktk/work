// 🌟 Digital Marketing Form Popup
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const popup = document.getElementById("popupMessage");
  
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault(); // stop default submit
        popup.classList.add("show");
  
        // Hide popup automatically after 3 seconds
        setTimeout(() => {
          popup.classList.remove("show");
          form.reset(); // clear form
        }, 3000);
      });
    }
  });
  