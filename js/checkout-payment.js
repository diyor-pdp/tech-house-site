document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const countEl = document.getElementById("items-count");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  const orderBtn = document.getElementById("placeOrderBtn");

  let items = 0;
  let sum = 0;

  cart.forEach(item => {
    const price = Number(item.price);
    const qty = Number(item.quantity);

    items += qty;
    sum += price * qty;
  });

  if (countEl) countEl.textContent = items;
  if (subtotalEl) subtotalEl.textContent = format(sum);
  if (totalEl) totalEl.textContent = format(sum);

  document.querySelectorAll('.payment-option input').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.payment-option')
        .forEach(el => el.classList.remove('active'));
      radio.closest('.payment-option').classList.add('active');
    });
  });

  orderBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="payment"]:checked');

    if (!selected) return;

    if (selected.value === "click") {
      window.location.href = "payment-click.html";
    } else {
      alert("Buyurtma qabul qilindi (Naqd to‘lov)");
      localStorage.removeItem("cart");
      window.location.href = "../index.html";
    }
  });
});

function format(n) {
  return n.toLocaleString("uz-UZ") + " so'm";
}
