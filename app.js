// Ürünler

const productData = [
  {
    id: 1,
    name: "Apple 2024 MacBook Pro Laptop mit M4",
    price: 2219.99,
    discountedPrice: 2019.99,
    image: "img/photo1.jpg",
  },
  {
    id: 2,
    name: "Samsung Galaxy Tab A9+ Wi-Fi Android-Tablet",
    price: 219.99,
    discountedPrice: 192.99,
    image: "img/photo2.jpg",
  },
  {
    id: 3,
    name: "Playstation®5 Standard Konsole (Slim)",
    price: 609.99,
    discountedPrice: 509.99,
    image: "img/photo3.jpg",
  },
];

const taxRate = 0.18;
const shippingPrice = 15;
const shippingFreePrice = 300;
const productsDiv = document.querySelector(`.products`);

// Sayfa Yüklendiğinde

window.addEventListener(`load`, () => {
  renderProducts();
  calculateCartPrice();
  localStorage.setItem(`taxRate`, taxRate);
  localStorage.setItem(`shippingPrice`, shippingPrice);
  localStorage.setItem(`shippingFreePrice`, shippingFreePrice);
});

// Kapsayıcı addeventlistener

productsDiv.addEventListener(`click`, (event) => {
  const quantityElement =
    event.target.parentElement.querySelector(".quantity-value");
  if (event.target.classList.contains("fa-minus")) {
    if (quantityElement.innerText > 1) {
      quantityElement.innerText--;
      calculateProductPrice(event.target);
    } else {
      const productName = event.target
        .closest(`.product-details`)
        .querySelector("h3").innerText;

      if (
        confirm(`${productName}'i sepetten silmek istediğinizden emin misini?`)
      ) {
        event.target.closest(`.product-info`).remove();
      }
    }
  } else if (event.target.classList.contains(`fa-plus`)) {
    quantityElement.innerText++;
    calculateProductPrice(event.target);
  }

  if (event.target.classList.contains("remove-btn")) {
    if (confirm(`Ürünü sepetten silmek istediğiniz emin misiniz?`)) {
      event.target.closest(`.product-info`).remove();
      calculateProductPrice(event.target);
    }
  }
});

// FONKSİYONLAR

// Fiyat Hesaplama

const calculateProductPrice = (target) => {
  const productInfoDiv = target.closest(`.product-details`);
  const price = parseFloat(
    productInfoDiv.querySelector(`.discount-price`).innerText
  );

  const quantity = parseInt(
    productInfoDiv.querySelector(`.quantity-value`).innerText
  );

  const productTotalDiv = productInfoDiv.querySelector(`.product-line-price`);
  productTotalDiv.innerText = (price * quantity).toFixed(2);
  calculateCartPrice();
};

// Ürünleri ekleme fonksiyonu

const renderProducts = () => {
  productsDiv.innerHTML = "";

  productData.forEach((product) => {
    productsDiv.innerHTML += `
      <div class="product-info" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" class="product-img" />

        <div class="product-details">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">
            <span class="discount-price">${product.discountedPrice.toFixed(
              2
            )}</span>
            <span class="old-price">${product.price.toFixed(2)}</span>
          </p>

          <div class="quantity-controller">
            
            <i class="fa-solid fa-minus qty-btn"></i>
            <span class="quantity-value">1</span>
            <i class="fa-solid fa-plus qty-btn"></i>
            
          </div>

          <button class="remove-btn">
            <i class="fa-solid fa-trash"></i> Remove
          </button>

          <div class="product-line-price">${product.discountedPrice.toFixed(2)}
          </div>
        </div>
      </div>
    `;
  });
};

const calculateCartPrice = () => {
  const summary = document.querySelector(".summary");
  let subTotal = 0;
  const lines = productsDiv.querySelectorAll(".product-line-price");
  lines.forEach((item) => {
    console.log(item.innerText);
    subTotal += parseFloat(item.innerText);
  });
  summary.querySelector("#subtotal").innerText = subTotal.toFixed(2);
  let cartTax = summary.querySelector("#cart-tax");
  cartTax.innerText = (subTotal * taxRate).toFixed(2);
  let cartShipping = summary.querySelector("#cart-shipping");
  if (subTotal > 300) {
    cartShipping.innerText = 0;
  } else {
    cartShipping.innerText = shippingPrice;
  }

  let cartTotal = summary.querySelector("#cart-total");
  cartTotal.innerText = parseFloat(subTotal + parseFloat(cartTax.innerText) + parseFloat(cartShipping.innerText)).toFixed(2)

};
