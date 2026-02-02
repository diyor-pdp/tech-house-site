document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const toggle = document.getElementById("togglePassword");
  const password = document.getElementById("password");

  if (toggle && password) {
    toggle.onclick = () => {
      const type = password.type === "password" ? "text" : "password";
      password.type = type;
      toggle.classList.toggle("fa-eye");
      toggle.classList.toggle("fa-eye-slash");
    };
  }

  if (form) {
    form.onsubmit = e => {
      e.preventDefault();

      alert("Muvaffaqiyatli kirdingiz!");

      setTimeout(() => {
        window.location.href = "../index.html";
      }, 500);
    };
  }
});
