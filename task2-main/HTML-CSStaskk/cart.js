const authbtn = document.getElementById("authbtn");
const currRole = localStorage.getItem("loginRole");

if (currRole) {
  authbtn.textContent = "Logout";
  authbtn.addEventListener("click", () => {
    localStorage.removeItem("loginRole");
    window.location.href = "login.html";
  });
} else {
  authbtn.textContent = "Login";
  authbtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}

const cartContainer = document.getElementById("cartContainer");
const cartSummary = document.getElementById("cartSummary");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartContainer.innerHTML = "";
  cartSummary.innerHTML = "";

  if (cart.length === 0) {
    cartSummary.style.display = "none";
    cartContainer.innerHTML = `<h2 style="text-align:center;color:red ">Your cart is empty.</h2>`;
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image"/>
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Total: ₹${itemTotal}</p>
         <div class="quantity-controls">
          <button class="qty-btn minus-btn" data-id="${item.id}"><strong>−</strong></button>
          <span class="qty-number">${item.quantity}</span>
          <button class="qty-btn plus-btn" data-id="${item.id}"><strong>+</strong></button>
        </div>
        <div class="cart-btns">
        <button class="remove-btn" data-id="${item.id}">Remove</button>
        <button class="CheckOut-btn" data-id="${item.id}">Check-Out</button>
        </div>
      </div>
    `;

    const removeBtn = cartItem.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => removeItemFromCart(item.id));
    const checkoutBtn = cartItem.querySelector(".CheckOut-btn");

    checkoutBtn.addEventListener("click", () => {
      alert("Item Checked");
      removeItemFromCart(item.id);
    });
    cartContainer.appendChild(cartItem);
    cartItem.querySelector(".plus-btn").addEventListener("click", () => {
      updateQuantity(item.id, item.quantity + 1);
    });

    cartItem.querySelector(".minus-btn").addEventListener("click", () => {
      if (item.quantity > 1) {
        updateQuantity(item.id, item.quantity - 1);
      } else {
        if (confirm("Are u Sure? Remove item from cart?")) {
          removeItemFromCart(item.id);
        }
      }
    });

    cartContainer.appendChild(cartItem);
  });

  cartSummary.innerHTML = `
    <h3>Cart Summary</h3>
    <p>Total Items: <strong class="summary">${cart.length}</strong></p>
    <p>Grand Total:<strong class="summary"> ₹${total}</strong></p>
    
  `;

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    alert("Checked..");
  });
}

function removeItemFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function updateQuantity(id, newQty) {
  const index = cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    cart[index].quantity = newQty;
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

renderCart();
