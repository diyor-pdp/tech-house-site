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
  const price = Number(item.price);
  const qty = Number(item.quantity);

  if (!isNaN(price) && !isNaN(qty)) {
    total += price * qty;
    count += qty;
  }
});

itemsCountEl.textContent = count;
subtotalEl.textContent = formatPrice(total);
totalEl.textContent = formatPrice(total);

document.getElementById("deliveryForm").addEventListener("submit", e => {
  e.preventDefault();
  window.location.href = "checkout-payment.html";
});
