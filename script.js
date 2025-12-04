const products = [
  { id: 1, name: "Coffee Beans", price: 10 },
  { id: 2, name: "Tea Box", price: 5 },
];

let cart = [];

function renderProducts() {
  const container = document.getElementById("products");
  products.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>£${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id) {
  cart.push(products.find((p) => p.id === id));
  document.getElementById("cartCount").innerText = cart.length;
}

function openCart() {
  document.getElementById("cartModal").style.display = "block";
  const items = cart.map((i) => `<p>${i.name} - £${i.price}</p>`).join("");
  document.getElementById("cartItems").innerHTML = items;
  const total = cart.reduce((sum, i) => sum + i.price, 0);
  document.getElementById("cartTotal").innerText = total;
}

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

renderProducts();
