document.addEventListener("DOMContentLoaded", () => {

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const navMenu = document.getElementById("navMenu");
  
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const icon = mobileMenuToggle.querySelector("i");
      if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Close menu when clicking nav links
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const icon = mobileMenuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        navMenu.classList.remove("active");
        const icon = mobileMenuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const q = item.querySelector(".faq-question");
    if (!q) return;

    q.onclick = () => {
      faqItems.forEach(i => i.classList.remove("active"));
      item.classList.toggle("active");
    };
  });

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const wishlistBtns = document.querySelectorAll(".wishlist-btn");
  const cartBtns = document.querySelectorAll(".add-to-cart-btn");

  function extractPrice(text) {
    return Number(text.replace(/\D/g, ""));
  }

  function updateBadge(id, count) {
    const el = document.getElementById(id);
    if (!el) return;

    if (count > 0) {
      el.textContent = count;
      el.style.display = "flex";
    } else {
      el.style.display = "none";
    }
  }

  function updateHeaderCounts() {
    const wishlistCount = wishlist.length;
    const cartCount = cart.reduce((s, p) => s + (p.quantity || 1), 0);

    updateBadge("wishlist-count", wishlistCount);
    updateBadge("cart-count", cartCount);
  }

  function updateWishlistIcons() {
    wishlistBtns.forEach(btn => {
      const card = btn.closest(".product-card");
      if (!card) return;

      const name = card.querySelector("h3")?.innerText;
      const icon = btn.querySelector("i");

      if (wishlist.find(p => p.name === name)) {
        icon.classList.remove("far");
        icon.classList.add("fas");
        btn.style.color = "#EF4444";
      } else {
        icon.classList.remove("fas");
        icon.classList.add("far");
        btn.style.color = "";
      }
    });
  }

  wishlistBtns.forEach(btn => {
    btn.onclick = e => {
      e.preventDefault();

      const card = btn.closest(".product-card");
      if (!card) return;

      const name = card.querySelector("h3").innerText;
      const priceText = card.querySelector(".price")?.innerText || "";
      const image = card.querySelector("img")?.src || "";

      const index = wishlist.findIndex(p => p.name === name);
      const icon = btn.querySelector("i");

      if (index === -1) {
        wishlist.push({
          name,
          price: extractPrice(priceText),
          image
        });
      } else {
        wishlist.splice(index, 1);
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      updateWishlistIcons();
      updateHeaderCounts();
    };
  });

  cartBtns.forEach(btn => {
    btn.onclick = e => {
      e.preventDefault();

      const card = btn.closest(".product-card");
      if (!card) return;

      const name = card.querySelector("h3").innerText;
      const priceText = card.querySelector(".price")?.innerText || "";
      const image = card.querySelector("img")?.src || "";
      const price = extractPrice(priceText);

      const found = cart.find(p => p.name === name);

      if (found) {
        found.quantity++;
      } else {
        cart.push({
          name,
          price,
          image,
          quantity: 1
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateHeaderCounts();
    };
  });

  const searchInput = document.querySelector(".search-bar input");
  const searchBtn = document.querySelector(".search-btn");

  if (searchBtn && searchInput) {
    searchBtn.onclick = () => {
      const q = searchInput.value.trim();
      if (q) {
        location.href =
          `pages/products.html?search=${encodeURIComponent(q)}`;
      }
    };

    searchInput.onkeypress = e => {
      if (e.key === "Enter") searchBtn.click();
    };
  }

  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (!header) return;

    header.style.boxShadow =
      window.scrollY > 100
        ? "0 4px 6px -1px rgba(0,0,0,0.1)"
        : "0 1px 2px 0 rgba(0,0,0,0.05)";
  });

  updateWishlistIcons();
  updateHeaderCounts();
});
