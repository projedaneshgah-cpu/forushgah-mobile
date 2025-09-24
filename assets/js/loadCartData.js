import { products } from "../../DB/DATA.js";
import { createToast } from "./showMassage.js";

let finalItem = null;

function getParams() {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("type");
  const id = params.get("id");

  return {
    type,
    id,
  };
}

function attachCartButtons() {
  document.querySelectorAll("[data-action]").forEach((btn) => {
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    newBtn.addEventListener("click", function () {
      changeQuantity(this);
    });
  });
}
function isGraterThan(id, type, newValue) {
  const item = products[type]?.find((item) => {
    return item.id == id;
  });

  return newValue > item.quantity;
}
function changeQuantity(btn) {
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  const type = btn.dataset.type;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((i) => String(i.id) === String(id) && i.type === type);

  if (!item) {
    createToast("اول به سبد خرید اضافه نمایید ⚠️", "attention");
    return;
  }

  let newValue = item.quantity + (action === "increment" ? 1 : -1);

  if (isGraterThan(id, type, newValue)) return;

  if (newValue < 1) {
    const index = cart.findIndex(
      (i) => String(i.id) === String(id) && i.type === type
    );
    if (index !== -1) {
      cart.splice(index, 1);
      createToast("محصول از سبد خرید حذف شد ❌", "failure");
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCartData();
      return;
    }
  }

  item.quantity = newValue;
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartData();
}

export function loadCartData() {
  const cartItemsWrapper = document.getElementById("cart-items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const params = getParams();

  finalItem = products[params.type]?.find((item) => {
    return item.id == params.id;
  });

  if (cart) {
    cartItemsWrapper.innerHTML = cart
      .map(
        (item) =>
          `<li>
                  <div class="flex gap-x-2 py-5">
                    <!-- Product -->
                    <div class="relative min-w-fit">
                      <a href="#">
                        <img alt="" class="h-[120px] w-[120px] rounded-xl" src="${item.image}">
                      </a>
                    </div>
                    <div class="w-full space-y-1.5">
                      <!-- Title -->
                      <a class="line-clamp-2 h-12 text-zinc-700 font-yekanBakhRegular" href="single-product.html">
                        ${item.name}
                      </a>
                      <!-- Attribute -->
                      <div class="flex items-center justify-between gap-x-2">
                        <!-- Price -->
                        <div class="text-gray-700">
                          <span class="text-sm">${item.price}</span>
                          <span class="text-sm">تومان</span>
                        </div>
                        <!-- Quantity -->
                        <div
                          class="quantity-container flex h-10 max-w-28 items-center justify-between rounded-lg border border-gray-100 px-2 py-1">
                          <button class="cursor-pointer" type="button" data-action="increment" data-id="${item.id}" data-type="${item.type}" id="sideInc">
                            <svg class="fill-green-500" xmlns="http://www.w3.org/2000/svg" width="18" height="18"
                              viewBox="0 0 256 256">
                              <path
                                d="M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z">
                              </path>
                            </svg>
                          </button>
                          <input value="${item.quantity}" disabled type="number"
                            class="flex h-5 w-full grow select-none items-center justify-center bg-transparent text-center text-sm text-zinc-700 outline-none">
                          <button class="cursor-pointer" type="button" data-action="decrement" data-id="${item.id}" data-type="${item.type}" id="sideDec"">
                            <svg class="fill-red-500" xmlns="http://www.w3.org/2000/svg" width="18" height="18"
                              viewBox="0 0 256 256">
                              <path d="M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128Z"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>`
      )
      .join("");

    attachCartButtons();

    if (cart.length > 0) {
      const item = cart.find(
        (i) => String(i.id) === String(params.id) && i.type === params.type
      );
      const elem = document.querySelector("#quantity-1");
      if (elem) elem.value = item?.quantity || 1;
    }

    // update cart total price
    let total = cart.reduce((sum, item) => {
      let price = Number(item.price.replace(/,/g, ""));
      return sum + price * (item.quantity || 1);
    }, 0);

    let formatted = total.toLocaleString("en-US");

    document.getElementById("total-price").textContent = formatted;
    document.getElementById("items-totalCount").textContent = cart
      ? cart.length
      : 0;
  }
}
