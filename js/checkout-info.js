const cart = JSON.parse(localStorage.getItem("cart")) || [];

const itemsCountEl = document.getElementById("items-count");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");

function formatPrice(n) {
  return n.toLocaleString("uz-UZ") + " so'm";
}

let total = 0;
let count = 0;

cart.forEach(item => {
  total += item.price * item.quantity;
  count += item.quantity;
});

itemsCountEl.textContent = count;
subtotalEl.textContent = formatPrice(total);
totalEl.textContent = formatPrice(total);

document.getElementById("infoForm").addEventListener("submit", e => {
  e.preventDefault();
  window.location.href = "checkout-delivery.html";
});
