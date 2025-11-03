var cart = [];

var items = [
  {
    id: 1001,
    name: "Nike Air Max 270",
    price: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Comfortable running shoes with air cushioning",
    quantity: 1,
    orderLimit: 10,
  },
  {
    id: 1002,
    name: "Apple AirPods Pro",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
    description: "Wireless earbuds with noise cancellation",
    quantity: 1,
    orderLimit: 15,
  },
  {
    id: 1003,
    name: "Samsung Galaxy Watch",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description: "Smartwatch with fitness tracking",
    quantity: 1,
    orderLimit: 8,
  },
  {
    id: 1004,
    name: "Sony WH-1000XM4 Headphones",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "Premium noise-cancelling headphones",
    quantity: 1,
    orderLimit: 12,
  },
  {
    id: 1005,
    name: "MacBook Pro 14",
    price: 1999.99,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    description: "Powerful laptop for professionals",
    quantity: 1,
    orderLimit: 5,
  },
];

for (var i = 0; i < items.length; i++) {
  cart.push(items[i]);
}

var shipping = 8;
var couponCode = null;
var coupon = "SAVE10";
var discountPercent = 10;
var minAmount = 50;

function showModal() {
  document.getElementById("modal").showPopover();
}

function hideModal() {
  document.getElementById("modal").hidePopover();
  document.getElementById("form").reset();
}

function closePopup() {
  document.getElementById("popup").hidePopover();
}

function getSubtotal() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].quantity;
  }
  return total;
}

function getDiscount() {
  if (couponCode === null) {
    return 0;
  }
  var subtotal = getSubtotal();
  if (subtotal < minAmount) {
    return 0;
  }
  var discount = (subtotal * discountPercent) / 100;
  return discount;
}

function getTotal() {
  var subtotal = getSubtotal();
  var discount = getDiscount();
  var total = subtotal + shipping - discount;
  return total;
}

function updateTotal() {
  var subtotal = getSubtotal();
  var total = getTotal();
  var discount = getDiscount();
  
  document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
  document.getElementById("total").innerText = "$" + total.toFixed(2);
  
  if (discount > 0) {
    document.getElementById("discount").classList.remove("hidden");
    document.getElementById("discount-amount").innerText = "-$" + discount.toFixed(2);
  } else {
    document.getElementById("discount").classList.add("hidden");
  }
}

function addItem(name, price, image, desc, limit) {
  var newItem = {
    id: Date.now(),
    name: name,
    price: parseFloat(price),
    image: image || "",
    description: desc || "",
    quantity: 1,
    orderLimit: parseInt(limit) || 12,
  };
  cart.push(newItem);
  showCart();
  updateTotal();
  hideModal();
}

function removeItem(itemId) {
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== itemId) {
      newCart.push(cart[i]);
    }
  }
  cart = newCart;
  showCart();
  updateTotal();
}

function increaseQty(itemId) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === itemId) {
      if (cart[i].quantity >= cart[i].orderLimit) {
        document.getElementById("popup").showPopover();
        return;
      }
      cart[i].quantity = cart[i].quantity + 1;
      break;
    }
  }
  showCart();
  updateTotal();
}

function decreaseQty(itemId) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === itemId) {
      if (cart[i].quantity > 1) {
        cart[i].quantity = cart[i].quantity - 1;
      }
      break;
    }
  }
  showCart();
  updateTotal();
}

function showCart() {
  var cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = '<li class="text-center py-8 text-gray-500">Your cart is empty. Add some items!</li>';
    return;
  }

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var li = document.createElement("li");
    li.className = "flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0 border-b";

    var imgUrl = item.image;
    if (!imgUrl) {
      imgUrl = "https://via.placeholder.com/100x100?text=No+Image";
    }
    
    var descHtml = "";
    if (item.description) {
      descHtml = '<p class="mx-0 mt-1 mb-0 text-xs text-gray-500">' + item.description + '</p>';
    }

    li.innerHTML = `
      <div class="shrink-0">
        <img class="h-24 w-24 max-w-full rounded-lg object-cover" src="${imgUrl}" alt="${item.name}" />
      </div>
      <div class="relative flex flex-1 flex-col justify-between">
        <div class="sm:col-gap-5 sm:grid sm:grid-cols-2">
          <div class="pr-8 sm:pr-5">
            <p class="text-base font-semibold text-gray-900">${item.name}</p>
            <p class="mx-0 mt-1 mb-0 text-sm text-gray-400">Price: $${item.price.toFixed(2)}</p>
            ${descHtml}
          </div>
          <div class="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
            <p class="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">
              $${(item.price * item.quantity).toFixed(2)}
            </p>
            <div class="sm:order-1">
              <div class="mx-auto flex h-8 items-stretch text-gray-600">
                <button onclick="decreaseQty(${item.id})" class="flex items-center justify-center rounded-l-md bg-gray-200 px-4 hover:bg-black hover:text-white">-</button>
                <div class="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase">${item.quantity}</div>
                <button onclick="increaseQty(${item.id})" class="flex items-center justify-center rounded-r-md bg-gray-200 px-4 hover:bg-black hover:text-white">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute top-0 right-0 flex sm:bottom-0 sm:top-auto">
          <button onclick="removeItem(${item.id})" class="flex rounded p-2 text-center text-gray-500 hover:text-red-600">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    `;

    cartList.appendChild(li);
  }
}

var form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    var name = document.getElementById("name").value.trim();
    var price = document.getElementById("price").value;
    var image = document.getElementById("image").value.trim();
    var desc = document.getElementById("desc").value.trim();
    var limit = document.getElementById("limit").value;
    
    if (name && price) {
      addItem(name, price, image, desc, limit);
    }
  });
}

var btnApply = document.getElementById("btn-apply");
if (btnApply) {
  btnApply.addEventListener("click", function() {
    var code = document.getElementById("coupon-input").value.trim().toUpperCase();
    var msg = document.getElementById("coupon-msg");
    
    if (code === coupon) {
      var subtotal = getSubtotal();
      if (subtotal >= minAmount) {
        couponCode = code;
        msg.innerText = "Coupon applied! You got " + discountPercent + "% off!";
        msg.className = "text-sm text-green-600";
        updateTotal();
      } else {
        msg.innerText = "Minimum purchase of $" + minAmount.toFixed(2) + " required for this coupon.";
        msg.className = "text-sm text-red-600";
        couponCode = null;
        updateTotal();
      }
    } else {
      msg.innerText = "Invalid coupon code!";
      msg.className = "text-sm text-red-600";
      couponCode = null;
      updateTotal();
    }
  });
}

var shippingEl = document.getElementById("shipping");
if (shippingEl) {
  shippingEl.innerText = "$" + shipping.toFixed(2);
}

window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeItem = removeItem;
window.closePopup = closePopup;
window.showModal = showModal;
window.hideModal = hideModal;

showCart();
updateTotal();
