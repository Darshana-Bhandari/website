document.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(".about-text");
  const windowHeight = window.innerHeight;

  elements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      // Adjust threshold for triggering
      el.classList.add("visible");
    } else {
      el.classList.remove("visible");
    }
  });
});

window.addEventListener("load", function () {
  const text = document.querySelector(".slogan");
  const text2 = document.querySelector(".title");
  text.classList.add("visible"); // Add the 'visible' class once the page has loaded
  text2.classList.add("visible"); // Add the 'visible' class once the page has loaded
});

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        } else {
          entry.target.classList.remove("visible");
        }
      });
    },
    { threshold: 0.2 } // Adjust threshold if needed
  );

  cards.forEach((card) => {
    observer.observe(card);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("popup");
  const closeBtn = document.getElementById("closePopup");

  // Show the popup after a delay (e.g., 2 seconds)
  setTimeout(() => {
    popup.style.visibility = "visible";
    popup.style.opacity = "1";
  }, 200);

  // Close the popup when the close button is clicked
  closeBtn.addEventListener("click", () => {
    popup.style.opacity = "0";
    popup.style.visibility = "hidden";
  });
});

const sliderWrapper = document.querySelector(".slider-wrapper");
const sliderItems = document.querySelectorAll(".slider-item");
const prevButton = document.getElementById("prev-Button");
const nextButton = document.getElementById("next-Button");
let currentIndex = 0;

function updateSlider() {
  sliderItems.forEach((item, index) => {
    item.classList.remove("center", "left", "right", "hidden");
    if (index === currentIndex) {
      item.classList.add("center");
    } else if (
      index ===
      (currentIndex - 1 + sliderItems.length) % sliderItems.length
    ) {
      item.classList.add("left");
    } else if (index === (currentIndex + 1) % sliderItems.length) {
      item.classList.add("right");
    } else {
      item.classList.add("hidden");
    }
  });
}

prevButton.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + sliderItems.length) % sliderItems.length;
  updateSlider();
});

nextButton.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % sliderItems.length;
  updateSlider();
});

updateSlider();

function redirectToCategory(category) {
  const encodedCategory = encodeURIComponent(category);
  window.location.href = `products.html?category=${encodedCategory}`;
}
