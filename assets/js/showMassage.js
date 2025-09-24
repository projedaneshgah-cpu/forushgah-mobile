// --------------> 👇show massage👇 <-------------//
const toastContainer = document.querySelector("#toast-container");
// baraye update nagah dashtan mogheyate toast ha ya haman alert ha
function updateToastPositions() {
  const toasts = toastContainer.querySelectorAll("div");

  let transformSize = 60; //pixel
  toasts.forEach((toast, index) => {
    toast.style.top = `${index * transformSize}px`;
  });
}

// tedad maximum massage
const TOAST_LIMIT = 3;

// sakht toast ha
export function createToast(content, state) {
  const div = document.createElement("div");
  div.className = `alert ${
    state == "success"
      ? "alert-success"
      : state == "attention"
      ? "alert-attention"
      : "alert-failure"
  }`;
  div.textContent = content;

  toastContainer.insertBefore(div, toastContainer.firstChild);

  const allToasts = toastContainer.querySelectorAll("div");
  if (allToasts.length > TOAST_LIMIT) {
    for (let i = TOAST_LIMIT; i < allToasts.length; i++) {
      allToasts[i].remove();
    }
  }

  updateToastPositions();

  requestAnimationFrame(() => {
    div.classList.add("show");
  });

  setTimeout(() => {
    div.classList.remove("show");
    div.addEventListener("transitionend", () => {
      div.remove();
      updateToastPositions();
    });
  }, 6000);
}

// --------------> ☝️show massage☝️ <-------------//
