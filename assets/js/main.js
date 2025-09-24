import { products } from "../../DB/DATA.js";
import { loadCartData } from "./loadCartData.js";

// primary laod
window.addEventListener("DOMContentLoaded", () => {
  createCategoryBtns();
  loadCartData(); // load cart
});

/////////////////////////////////////// open and close mobile navbar
document.addEventListener("DOMContentLoaded", function () {
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("overlay");
  const openBtn = document.querySelector(".menu-mobile");

  function openMenu() {
    menu.classList.remove("translate-x-full");
    overlay.classList.remove("hidden");
    overlay.classList.add("opacity-100");
  }
  function closeMenu() {
    menu.classList.add("translate-x-full");
    overlay.classList.add("hidden");
    overlay.classList.remove("opacity-100");
  }
  openBtn.addEventListener("click", openMenu);
  overlay.addEventListener("click", closeMenu);
});
/////////////////////////////////////// open filter in search products
if (document.getElementById("mobile-filter")) {
  const filters = document.getElementById("mobile-filter");
  const openFilter = document.querySelector(".filter-mobile");
  const closeFilter = document.getElementById("closeFilter");
  function openMenu() {
    filters.classList.remove("translate-y-full");
  }
  function closeMenu() {
    filters.classList.add("translate-y-full");
  }
  openFilter.addEventListener("click", openMenu);
  closeFilter.addEventListener("click", closeMenu);
}
/////////////////////////////////////// open and close menu/submenu
document.addEventListener("DOMContentLoaded", function () {
  const menuToggles = document.querySelectorAll(".menu-toggle");
  menuToggles.forEach((toggle) => {
    toggle.addEventListener("click", function () {
      const submenu = this.nextElementSibling;
      const icon = this.querySelector("img");
      if (submenu.classList.contains("hidden")) {
        submenu.classList.remove("hidden");
        icon.classList.add("rotate-180");
      } else {
        submenu.classList.add("hidden");
        icon.classList.remove("rotate-180");
      }
    });
  });
});
/////////////////////////////////////// go to up btn
window.addEventListener("scroll", function () {
  if (document.getElementById("btn-back-to-top")) {
    let btnGoToUp = document.getElementById("btn-back-to-top");
    if (window.scrollY > 200) {
      btnGoToUp.style.display = "flex";
    } else {
      btnGoToUp.style.display = "none";
    }
  }
});
if (document.getElementById("btn-back-to-top")) {
  document
    .getElementById("btn-back-to-top")
    .addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
if (document.getElementById("btn-back-to-top")) {
  document.getElementById("btn-back-to-top").style.display = "none";
}

// --------------> 👇category btns👇 <-------------//
function createCategoryBtns() {
  const container = document.getElementById("categoryList");
  const staticBtn = container?.querySelector("li");

  if (staticBtn && container) {
    for (const key in products) {
      const element = `
        <li class="dynamic">
          <button
            class="category-btn text-right w-full px-4 py-2 rounded-lg hover:bg-zinc-100 cursor-pointer text-sm"
            data-category="${key}"
          >
            ${key}
          </button>
        </li>
      `;
      staticBtn.insertAdjacentHTML("beforebegin", element);
    }

    const buttons = container.querySelectorAll(".category-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => createCards(btn));
    });

    const firstDynamic = container.querySelector("li.dynamic .category-btn");
    if (firstDynamic) {
      createCards(firstDynamic);
    }
  }
}
// --------------> ☝️category btns☝️ <-------------//

// --------------> 👇create cards👇 <-------------//
function createCards(btn) {
  const buttons = document.querySelectorAll(".category-btn");
  const productList = document.getElementById("productList");
  const category = btn.dataset.category;
  const items = products[category] || [];
  productList.innerHTML = items
    .map(
      (item) =>
        `<div class="card swiper-slide bg-white border border-zinc-200 rounded-2xl p-2 md:p-3 text-sm hover:shadow-custom transition-shadow">
      <a href="./singleProduct.html?type=${category}&id=${
          item.id
        }" class="text-zinc-800">
        <img class="rounded-xl mb-3" src="${item.image}">
      </a>
      <p class="text-zinc-400 text-xs">
        ${item.subTitle}
      </p>
      <a href="./singleProduct.html?type=${category}&id=${
          item.id
        }" class="text-zinc-800 text-xs md:text-sm h-8 lg:h-10 line-clamp-2 mt-2">
        ${item.title}
      </a>
      <div class="flex items-center justify-between mt-4">
        <div class="flex gap-1.5">
        ${item.colors
          .map(
            (color) =>
              `<div class="size-4 rounded-full" style="background-color:${color}"></div>`
          )
          .join("")}
        </div>
        <div class="flex items-start gap-x-1 text-xs text-zinc-500">
          <span>
            <span>
              (${item.rateCount})
            </span>
            <span>
              ${item.rating}
            </span>
          </span>
          <svg class="fill-primary-500" xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="#f9bc00" viewBox="0 0 256 256"><path d="M234.5,114.38l-45.1,39.36,13.51,58.6a16,16,0,0,1-23.84,17.34l-51.11-31-51,31a16,16,0,0,1-23.84-17.34L66.61,153.8,21.5,114.38a16,16,0,0,1,9.11-28.06l59.46-5.15,23.21-55.36a15.95,15.95,0,0,1,29.44,0h0L166,81.17l59.44,5.15a16,16,0,0,1,9.11,28.06Z"></path></svg>
        </div>
      </div>
      <div class="flex items-center justify-end border-t border-dashed border-zinc-300 mt-4 pt-2">
        <div class="text-zinc-800 flex items-center gap-x-1 justify-end font-yekanBakhBold text-lg">
          ${item.price}
          <img class="size-4" src="./assets/image/icons/toman.png" alt="">
        </div>
      </div>
    </div>`
    )
    .join("");
  buttons.forEach((b) => b.classList.remove("bg-zinc-100", "text-primary-500"));
  btn.classList.add("bg-zinc-100", "text-primary-500");
}
// --------------> ☝️create cards☝️ <-------------//

/////////////////////////////////////// modal login register
document.querySelectorAll(".show-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-modal-id");
    const modal = document.getElementById(id);
    const content = modal.querySelector(".modal-content");

    modal.classList.remove("hidden");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        content.classList.remove("opacity-0", "scale-95");
        content.classList.add("opacity-100", "scale-100");
      });
    });
  });
});
document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = btn.closest(".Mymodal");
    const content = modal.querySelector(".modal-content");
    content.classList.remove("opacity-100", "scale-100");
    content.classList.add("opacity-0", "scale-95");
    setTimeout(() => modal.classList.add("hidden"), 300);
  });
});
document.querySelectorAll(".Mymodal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      const content = modal.querySelector(".modal-content");
      content.classList.remove("opacity-100", "scale-100");
      content.classList.add("opacity-0", "scale-95");
      setTimeout(() => modal.classList.add("hidden"), 300);
    }
  });
});

////////////////////////////////////////// modal login register
document.querySelectorAll(".open-modal").forEach((button) => {
  button.addEventListener("click", () => {
    const modalId = button.getAttribute("data-modal");
    const modal = document.getElementById(modalId);
    const modalBox = modal.querySelector(".modal-box");

    modal.classList.remove("hidden");
    setTimeout(() => {
      modal.classList.add("opacity-100");
      modalBox.classList.remove("opacity-0", "scale-90");
    }, 10);
  });
});
document.querySelectorAll(".close-modal").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = button.closest(".modal");
    const modalBox = modal.querySelector(".modal-box");
    modal.classList.remove("opacity-100");
    modalBox.classList.add("opacity-0", "scale-90");
    setTimeout(() => modal.classList.add("hidden"), 300);
  });
});
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      const modalBox = modal.querySelector(".modal-box");
      modal.classList.remove("opacity-100");
      modalBox.classList.add("opacity-0", "scale-90");
      setTimeout(() => modal.classList.add("hidden"), 300);
    }
  });
});

////////////// mobile cart open close
const cartBtn = document.getElementById("cart-toggle-btn");
const cartDropdown = document.getElementById("cart-dropdown");
if (!cartBtn || !cartDropdown) throw new Error("cart elements not found");

const isTouchDevice =
  "ontouchstart" in window ||
  navigator.maxTouchPoints > 0 ||
  navigator.msMaxTouchPoints > 0 ||
  (window.matchMedia &&
    window.matchMedia("(hover: none) and (pointer: coarse)").matches);

cartBtn.setAttribute(
  "aria-expanded",
  cartDropdown.classList.contains("hidden") ? "false" : "true"
);
cartDropdown.setAttribute("tabindex", "-1");

if (isTouchDevice) {
  cartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opened = !cartDropdown.classList.contains("hidden");
    if (opened) {
      cartDropdown.classList.add("hidden");
      cartBtn.setAttribute("aria-expanded", "false");
    } else {
      cartDropdown.classList.remove("hidden");
      cartBtn.setAttribute("aria-expanded", "true");
      cartBtn.focus();
    }
  });

  cartDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener(
    "click",
    () => {
      if (!cartDropdown.classList.contains("hidden")) {
        cartDropdown.classList.add("hidden");
        cartBtn.setAttribute("aria-expanded", "false");
      }
    },
    { passive: true }
  );
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!cartDropdown.classList.contains("hidden")) {
      cartDropdown.classList.add("hidden");
      cartBtn.setAttribute("aria-expanded", "false");
      cartBtn.focus();
    }
  }
});
