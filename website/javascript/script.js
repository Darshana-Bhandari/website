// Handle the fade-out effect when navigating to a new page
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".transition-link");

  links.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault(); // Prevent the immediate link navigation

      // Apply fade-out effect
      document.body.classList.add("fade-out");

      // Wait for the fade-out effect to complete (1s delay)
      setTimeout(() => {
        // Now navigate to the target page
        window.location.href = link.href;
      }, 300); // Timeout matches the duration of the fade-out effect
    });
  });
});

const search = document.querySelector(".search-box");
const btn = document.querySelector(".btn");
const input = document.querySelector(".input");

btn.addEventListener("click", () => {
  search.classList.toggle("active");
  input.focus();
});
