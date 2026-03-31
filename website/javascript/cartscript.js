document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.querySelector(".inner-container");
  const totalPriceElement = document.querySelector(
    ".total-price span:nth-child(2)"
  );
  const checkoutContainer = document.querySelector(".checkout-container");
  const emptyCartMessage = document.querySelector(".empty-cart-message");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartContainer.innerHTML = ""; // Clear existing items
    let total = 0;

    if (cart.length === 0) {
      // Hide checkout button and total price, show empty cart message
      checkoutContainer.style.display = "none";
      emptyCartMessage.style.display = "block";
      document.querySelector(".total-price").style.display = "none";
      return;
    }

    // Show checkout button and total price, hide empty cart message
    checkoutContainer.style.display = "flex";
    emptyCartMessage.style.display = "none";
    document.querySelector(".total-price").style.display = "block";

    cart.forEach((item, index) => {
      const itemPrice =
        parseFloat(item.price.replace("Rs", "").trim()) * item.quantity;
      total += itemPrice;

      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-list");
      cartItem.innerHTML = `
    <div class="image-holder">
        <img src="${item.image}" alt="${item.name}">
    </div>
    <div class="product-details">
        <div class="product-name"><p>${item.name}</p></div>
        <div class="price"><p>${item.price}</p></div>
        <div class="quantity-control">
            <button class="decrease" data-index="${index}" onclick="reload()">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="increase" data-index="${index}" onclick="reload()">+</button>
        </div>
        <button class="remove" data-index="${index}">Remove</button>
    </div>
`;

      cartContainer.appendChild(cartItem);
    });

    updateTotalPrice(total);
    attachEventListeners();
  }

  function updateTotalPrice(total) {
    totalPriceElement.textContent = `Rs ${total}`;
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function changeQuantity(index, delta) {
    cart[index].quantity = Math.max(1, cart[index].quantity + delta);
    saveCart();
    renderCart();
  }

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function removeFromCartWithAnimation(index) {
    const cartItem = document.querySelector(
      `.cart-list:nth-child(${index + 1})`
    );

    if (cartItem) {
      // Add slide-up animation class
      cartItem.classList.add("slide-up");

      // Wait for the animation to finish before removing the item
      cartItem.addEventListener("animationend", () => {
        // Remove item from cart array
        cart.splice(index, 1);
        location.reload();
        // Update localStorage
        saveCart();

        // Re-render the cart
        renderCart();
      });
    }
  }

  function attachEventListeners() {
    const removeButtons = document.querySelectorAll(".remove");
    const increaseButtons = document.querySelectorAll(".increase");
    const decreaseButtons = document.querySelectorAll(".decrease");

    removeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        removeFromCartWithAnimation(index);
      });
    });

    increaseButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        changeQuantity(index, 1);
      });
    });

    decreaseButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = button.getAttribute("data-index");
        changeQuantity(index, -1);
      });
    });
  }

  renderCart();
});

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingProduct = cart.find((item) => item.name === product.name);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push(product);
  }

  saveCart(cart);
}

function reload() {
  location.reload();
}

const checkoutButton = document.getElementById("checkout-button");
const login = document.querySelector(".login-container");

checkoutButton.addEventListener("click", () => {
  login.style.display = "flex";
});

const closeLogin = document.querySelector(".close-btn");
closeLogin.addEventListener("click", () => {
  login.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.querySelector(".login-btn");
  const emailInput = document.querySelector("input[type='email']");
  const passwordInput = document.querySelector("input[type='password']");
  const loginBox = document.querySelector(".login-box");
  const closeBtn = document.getElementById("closePopup");

  loginBtn.addEventListener("click", function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    alert("Coming soon........");
  });

  closeBtn.addEventListener("click", function () {
    document.querySelector(".login-container").style.display = "none";
  });
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
const register = document.querySelector(".register");
const loginBox = document.querySelector(".login-box");
register.addEventListener("click", () => {
  alert("Coming soon........");
});
