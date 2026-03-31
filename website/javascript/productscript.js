document.addEventListener("DOMContentLoaded", () => {
  const filterBox = document.querySelector(".filter-box");
  const popup = document.getElementById("price-filter-popup");
  const filterOkButton = document.getElementById("filter-ok-button");
  const filterCancelButton = document.getElementById("filter-cancel-button");
  const minPriceInput = document.getElementById("min-price");
  const maxPriceInput = document.getElementById("max-price");
  const productsContainer = document.querySelector(".products-container");
  const products = Array.from(productsContainer.children);
  const Message = document.querySelector(".range-error");

  // Show popup when the filter button is clicked
  filterBox.addEventListener("click", () => {
    popup.style.display = "flex";
  });

  // Close popup without filtering
  filterCancelButton.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // Apply filter when OK button is clicked
  filterOkButton.addEventListener("click", () => {
    const minPrice = parseInt(minPriceInput.value) || 0;
    const maxPrice = parseInt(maxPriceInput.value) || Infinity;
    if (minPrice <= maxPrice) {
      products.forEach((product) => {
        const price = getPrice(product);
        if (price >= minPrice && price <= maxPrice) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });

      // Close the popup
      popup.style.display = "none";
    } else {
      Message.innerHTML = "Invalid range";
    }
  });

  // Utility function to extract price
  function getPrice(product) {
    const priceText = product
      .querySelector(".price p")
      .textContent.replace(/[^\d]/g, "");
    return parseInt(priceText);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const addToCartButtons = document.querySelectorAll(".more");
  const popup = document.getElementById("popup");
  const popupOkButton = document.getElementById("popup-ok");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const productCard = event.target.closest(".product-card");

      const product = {
        name: productCard.querySelector(".name p").textContent.trim(),
        desc: productCard.querySelector(".desc p").textContent.trim(),
        price: productCard.querySelector(".price p").textContent.trim(),
        image: productCard.querySelector(".image-holder img").src,
        quantity: 1,
      };

      addToCart(product);
      showPopup(); // Show the popup
    });
  });

  function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingProduct = cart.find((item) => item.name === product.name);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function showPopup() {
    popup.style.display = "flex"; // Make the popup visible
  }

  popupOkButton.addEventListener("click", () => {
    popup.style.display = "none"; // Hide the popup
  });

  // Optional: Close the popup when clicking outside of it
  popup.addEventListener("click", (event) => {
    if (event.target === popup) {
      popup.style.display = "none";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.querySelector(".products-container");
  const showInput = document.querySelector(".sorting .show input");
  const sortDropdown = document.querySelector(".sorting .sort-by select");
  const filterBox = document.querySelector(".filter-box");
  const products = Array.from(productsContainer.children);

  // Handle Show Input
  showInput.addEventListener("input", () => {
    const limit = parseInt(showInput.value) || products.length;
    products.forEach((product, index) => {
      product.style.display = index < limit ? "block" : "none";
    });
  });

  // Handle Sorting
  sortDropdown.addEventListener("change", () => {
    const value = sortDropdown.value;
    let sortedProducts;

    if (value === "2") {
      // Sort by price descending
      sortedProducts = products.sort((a, b) => getPrice(b) - getPrice(a));
    } else if (value === "1") {
      // Sort by price ascending
      sortedProducts = products.sort((a, b) => getPrice(a) - getPrice(b));
    } else {
      // Default sorting (original order)
      sortedProducts = products;
    }

    productsContainer.innerHTML = "";
    sortedProducts.forEach((product) => productsContainer.appendChild(product));
  });

  // Utility: Get price from a product card
  function getPrice(product) {
    const priceText = product
      .querySelector(".price p")
      .textContent.replace(/[^\d]/g, "");
    return parseInt(priceText);
  }
});

function reloadpage() {
  setTimeout(function () {
    location.reload();
  }, 10);
}

document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.querySelector(".products-container");
  const products = Array.from(productsContainer.children);
  const resultsText = document.querySelector(".results p");
  const showInput = document.querySelector(".sorting .show input");

  // Update the "Showing X-Y of Z results" text
  function updateResultsText() {
    const visibleProducts = products.filter(
      (product) => product.style.display !== "none"
    );
    const totalProducts = products.length;
    const visibleCount = visibleProducts.length;
    resultsText.textContent = `Showing 1-${visibleCount} of ${totalProducts} results`;
  }

  // Event listener for "Show" input to control the number of products displayed
  showInput.addEventListener("input", () => {
    const limit = parseInt(showInput.value) || products.length;
    products.forEach((product, index) => {
      product.style.display = index < limit ? "block" : "none";
    });
    updateResultsText();
  });

  // Initial update of results text on page load
  updateResultsText();
});
document.addEventListener("DOMContentLoaded", function () {
  const productsHeading = document.querySelector(".products-foreground");

  if (productsHeading) {
    setTimeout(() => {
      productsHeading.classList.add("visible");
    }, 300); // Delay to enhance the effect
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // Get the category from the URL
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category");

  if (!category) {
    console.error("No category passed in the URL");
    return;
  }

  // Get all product cards
  const productCards = document.querySelectorAll(".product-card");
  let productFound = false;

  productCards.forEach((card) => {
    const productNameElement = card.querySelector(".name p");
    if (productNameElement) {
      const productName = productNameElement.textContent.trim();

      // Check if the product name includes the category
      if (productName.toLowerCase().includes(category.toLowerCase())) {
        card.style.display = "block"; // Show matching product
        productFound = true;
      } else {
        card.style.display = "none"; // Hide other products
      }
    }
  });

  // If no products match, show a "Product not found" message
  if (!productFound) {
    const container = document.querySelector(".products-container");
    container.innerHTML = `<p style="text-align: center;">No products found for category "${category}".</p>`;
  }
});
