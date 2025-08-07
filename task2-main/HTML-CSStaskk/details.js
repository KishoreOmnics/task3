const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");
const places = ["India", "China", "Japan", "USA"];
let idx = Math.floor(Math.random() * 4);
const productsDet = JSON.parse(localStorage.getItem("products")) || [];
const product = productsDet.find((p) => p.id == productId);
let rating = (Math.random() * 2 + 3).toFixed(1);
if (product) {
  const container = document.getElementById("product-container");
  const star = "&#9733";
  container.innerHTML = `
        <button class="back-btn" onclick="window.location.href='index.html'">← Back</button>
        <div class="product-card">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-details">
            <h2>${product.name}</h2>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Item-Info:</strong> ${product.desc}</p>
            <p class="price"><span class="Price-head">Item-price:</span> ₹${
              product.price
            }/-</p>
            <p class="rating"><strong>Rating:</strong> ${rating}/ 5 ${star.repeat(
    rating
  )}</p>
  <p class="Made-In">Made In ${places[idx]}</p>
            <button class="buy-btn" id="add-to-cart">Add to Cart</button>
          </div>
        </div>
      `;
} else {
  document.getElementById("product-container").innerHTML =
    "<p>Product not found or missing ID in URL.</p>";
}

// function addCart() {}
const cartBtn = document.getElementById("add-to-cart");
cartBtn.addEventListener("click", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find((item) => item.id == product.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} has been added to your cart!`);
});
