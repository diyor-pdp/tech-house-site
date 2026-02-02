document.addEventListener("DOMContentLoaded", () => {

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const payAmount = document.getElementById("payAmount");
  const confirmBtn = document.getElementById("confirmPayment");

  let sum = 0;
  cart.forEach(item => {
    sum += item.price * item.quantity;
  });

  payAmount.textContent = sum.toLocaleString("uz-UZ") + " so'm";

  confirmBtn.addEventListener("click", () => {
    localStorage.removeItem("cart");
    window.location.href = "order-success.html";
  });

});
