const totalElement = document.querySelector(".total");
const productCards = document.querySelectorAll(".card");

function getUnitPrice(card) {
  const priceText = card.querySelector(".unit-price").textContent;
  return Number(priceText.replace("$", "").trim());
}

function updateTotalPrice() {
  let total = 0;

  document.querySelectorAll(".card").forEach((card) => {
    const unitPrice = getUnitPrice(card);
    const quantity = Number(card.querySelector(".quantity").textContent);

    total += unitPrice * quantity;
  });

  totalElement.textContent = `${total} $`;
}

productCards.forEach((card) => {
  const plusButton = card.querySelector(".fa-plus-circle");
  const minusButton = card.querySelector(".fa-minus-circle");
  const deleteButton = card.querySelector(".fa-trash-alt");
  const heartButton = card.querySelector(".fa-heart");
  const quantityElement = card.querySelector(".quantity");

  plusButton.addEventListener("click", () => {
    quantityElement.textContent = Number(quantityElement.textContent) + 1;
    updateTotalPrice();
  });

  minusButton.addEventListener("click", () => {
    const quantity = Number(quantityElement.textContent);

    if (quantity > 0) {
      quantityElement.textContent = quantity - 1;
      updateTotalPrice();
    }
  });

  deleteButton.addEventListener("click", () => {
    card.closest(".card-body").remove();
    updateTotalPrice();
  });

  heartButton.addEventListener("click", () => {
    heartButton.classList.toggle("liked");
    heartButton.style.color = heartButton.classList.contains("liked")
      ? "red"
      : "black";
  });
});
