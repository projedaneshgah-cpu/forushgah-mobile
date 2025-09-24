import { products } from "../../DB/DATA.js";
import { loadCartData } from "./loadCartData.js";
import { createToast } from "./showMassage.js";

//for global access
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

document.addEventListener("DOMContentLoaded", function () {
  loadProduct();
  loadCartData();
});

// --------------> 👇zoomBox👇 <-------------//
const subImages = document.getElementById("subImages");
const mainImage = document.getElementById("mainImage");
const zoomBox = document.getElementById("zoomBox");
const zoomLens = document.getElementById("zoomLens");
function isMobile() {
  return window.innerWidth <= 768;
}
if (mainImage) {
  mainImage.addEventListener("mousemove", function (event) {
    if (isMobile()) return;
    const { left, top, width, height } = mainImage.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    const lensSize = 80;
    const lensX = Math.max(0, Math.min(x - lensSize / 2, width - lensSize));
    const lensY = Math.max(0, Math.min(y - lensSize / 2, height - lensSize));
    zoomLens.style.left = `${lensX}px`;
    zoomLens.style.top = `${lensY}px`;
    const zoomLevel = 2;
    zoomBox.style.backgroundImage = `url(${mainImage.src})`;
    zoomBox.style.backgroundSize = `${width * zoomLevel}px ${
      height * zoomLevel
    }px`;
    zoomBox.style.backgroundPosition = `-${lensX * zoomLevel}px -${
      lensY * zoomLevel
    }px`;
    zoomLens.classList.remove("hidden");
    zoomBox.classList.remove("hidden");
  });
}
if (mainImage) {
  mainImage.addEventListener("mouseleave", function () {
    zoomLens.classList.add("hidden");
    zoomBox.classList.add("hidden");
  });
}
// --------------> ☝️zoomBox☝️ <-------------//

function changeImage(element) {
  mainImage.src = element.src;
}

//bakhsh load data
// --------------> 👇loading data👇 <-------------/
function loadProduct() {
  const params = getParams();
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  finalItem = products[params.type].find((item) => {
    return item.id == params.id;
  });

  mainImage.src = finalItem.image;

  finalItem.subImages.forEach((image) => {
    const img = document.createElement("img");
    img.className =
      "w-20 h-20 object-cover rounded-md cursor-pointer border border-zinc-200 hover:border-zinc-400 opacity-80 hover:opacity-100 transition-all";
    img.src = image;
    img.addEventListener("click", () => changeImage(img));
    subImages.append(img);
  });

  document.getElementById("title").textContent = finalItem.title;
  document.getElementById("subTitle").textContent = finalItem.subTitle;
  document.getElementById("commentCount").textContent = finalItem.commentCount;
  document.getElementById("rating").textContent = finalItem.rating;
  document.getElementById("rateCount").textContent = `(${finalItem.rateCount})`;
  document.getElementById("satisfaction").textContent = finalItem.satisfaction;
  document.getElementById("price").textContent = finalItem.price;
  document.getElementById("price-mobile").textContent = finalItem.price;
  document.querySelectorAll(".quantity").forEach((item) => {
    item.textContent = finalItem.quantity;
  });

  document.getElementById("mainInc").dataset.id = finalItem.id;
  document.getElementById("mainInc").dataset.type = params.type;
  document.getElementById("mainDec").dataset.id = finalItem.id;
  document.getElementById("mainDec").dataset.type = params.type;

  // load colors
  const colorContainer = document.getElementById("colors");
  const item = cart.find((p) => p.type === params.type && p.id == params.id);
  finalItem.colors.map((color, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <input type="radio" id="${index}" ${
      item ? item.color == color && "checked" : index == 0 && "checked"
    } name="hosting" value="${color}" class="hidden peer" required="">
              <label for="${index}"
                  class="inline-flex items-center justify-center px-2 py-3 text-gray-600 bg-white border-2 border-gray-200 rounded-2xl cursor-pointer peer-checked:border-primary-300 hover:text-gray-600 hover:bg-gray-100">
                  <div class="flex gap-x-2">
                    <div class="w-5 h-5 rounded-full" style="background-color: ${color}"></div>
                  </div>
              </label>
    `;
    colorContainer.append(li);
  });

  if (cart.length > 0) {
    const item = cart.find(
      (i) => String(i.id) === String(params.id) && i.type === params.type
    );
    document.querySelector("#quantity-1").value = item?.quantity || 1;
  }
}
// --------------> ☝️laoding data☝️ <-------------//

// --------------> 👇cart functionality👇 <-------------//
const addToCartBtn = document.querySelectorAll(".addToCart-btn");
addToCartBtn.forEach((btn) =>
  btn.addEventListener("click", () => {
    addToCart();
  })
);
function addToCart() {
  const params = getParams();
  if (!finalItem) {
    alert("mahsul peyda nashod !!!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(
    (p) => p.type === params.type && p.id == params.id
  );

  if (!existing) {
    cart.push({
      type: params.type,
      color: document.querySelector('input[name="hosting"]:checked').value,
      id: finalItem.id,
      name: finalItem.title,
      price: finalItem.price,
      image: finalItem.image,
      quantity: 1,
    });
    createToast("به سبد خرید اضافه شد ✅", "success");
  } else {
    createToast("در سبد خرید وجود دارد ⚠️", "attention");
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartData();
}
// --------------> ☝️cart functionality☝️ <-------------//
