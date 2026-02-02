document.addEventListener("DOMContentLoaded", () => {

  const list = document.getElementById("cart-list");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function format(n) {
    return n.toLocaleString("uz-UZ") + " so'm";
  }

  function updateHeader() {
    if (!cartCount) return;
    cartCount.textContent = cart.reduce((s, p) => s + p.quantity, 0);
  }

  function render() {
    list.innerHTML = "";

    if (!cart.length) {
      list.innerHTML = "<p>Savatcha bo‘sh</p>";
      subtotalEl.textContent = "0 so'm";
      totalEl.textContent = "0 so'm";
      updateHeader();
      return;
    }

    let sum = 0;

    cart.forEach((item, index) => {

      if (!item.quantity) item.quantity = 1;

      sum += item.price * item.quantity;

      const row = document.createElement("div");
      row.className = "cart-item";

      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">

        <div class="cart-info">
          <h4>${item.name}</h4>
          <div class="cart-price">${format(item.price)}</div>
        </div>

        <div class="cart-actions">
          <div class="cart-qty">
            <button class="qty-btn minus">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn plus">+</button>
          </div>
          <i class="remove-btn fas fa-xmark"></i>
        </div>
      `;

      row.querySelector(".minus").onclick = () => {
        if (item.quantity > 1) {
          item.quantity--;
          save();
          render();
        }
      };

      row.querySelector(".plus").onclick = () => {
        item.quantity++;
        save();
        render();
      };

      row.querySelector(".remove-btn").onclick = () => {
        cart.splice(index, 1);
        save();
        render();
      };

      list.appendChild(row);
    });

    subtotalEl.textContent = format(sum);
    totalEl.textContent = format(sum);
    updateHeader();
  }

  render();
});
