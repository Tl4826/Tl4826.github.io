const products = [
  { id: 1, name: "Áo dài thêu họa tiết", price: 122000, image: "images/ao-dai-1.jpg" },
  { id: 2, name: "Áo dài truyền thống", price: 400000, image: "images/ao-dai-2.jpg" },
  { id: 3, name: "Áo dài", price: 350000, image: "images/ao-dai-3.jpg" },
  { id: 4, name: "Áo dài hiện đại", price: 564000, image: "images/ao-dai-4.jpg" }
];

const list = document.getElementById("product-list");
const emptyMsg = document.getElementById("empty-msg");
const searchInput = document.getElementById("search-input");

const cartCount = document.getElementById("cart-count");
const modalCount = document.getElementById("modal-count");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");
const cartFooter = document.getElementById("cart-footer");
const cartTotal = document.getElementById("cart-total");

const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const accountBtn = document.getElementById("account-btn");
const toast = document.getElementById("toast");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let toastTimer = null;

// Hiển thị danh sách sản phẩm
function renderProducts(productArray) {
  list.innerHTML = "";

  if (productArray.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  productArray.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${product.price.toLocaleString("vi-VN")}đ</p>
      <button type="button" class="cart-btn">🛒</button>
    `;

    card.querySelector(".cart-btn").addEventListener("click", () => {
      addToCart(product.id);
    });

    list.appendChild(card);
  });
}

// Tìm kiếm sản phẩm theo tên
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(keyword)
  );
  renderProducts(filtered);
});

// Hiện thông báo ngắn khi thêm vào giỏ
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// Lưu giỏ hàng vào localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Thêm sản phẩm vào giỏ
function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast("Đã thêm " + product.name + " vào giỏ hàng");
}

// Tăng hoặc giảm số lượng
function changeQuantity(productId, change) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== productId);
  }

  saveCart();
  renderCart();
}

// Xóa một sản phẩm khỏi giỏ
function removeItem(productId) {
  cart = cart.filter(entry => entry.id !== productId);
  saveCart();
  renderCart();
}

// Hiển thị lại giỏ hàng và tổng tiền
function renderCart() {
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalQty += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  cartCount.textContent = totalQty;
  cartCount.style.display = totalQty > 0 ? "inline-block" : "none";
  modalCount.textContent = totalQty;
  cartTotal.textContent = totalPrice.toLocaleString("vi-VN") + "đ";

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Giỏ hàng đang trống.</p>';
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "flex";

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.price.toLocaleString("vi-VN")}đ</p>
      </div>
      <div class="qty-box">
        <button type="button" class="minus-btn">-</button>
        <span>${item.quantity}</span>
        <button type="button" class="plus-btn">+</button>
        <button type="button" class="remove-btn">Xóa</button>
      </div>
    `;

    row.querySelector(".minus-btn").addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });
    row.querySelector(".plus-btn").addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });
    row.querySelector(".remove-btn").addEventListener("click", () => {
      removeItem(item.id);
    });

    cartItems.appendChild(row);
  });
}

// Mở và đóng modal giỏ hàng
cartOpenBtn.addEventListener("click", () => {
  cartModal.style.display = "flex";
});

cartCloseBtn.addEventListener("click", () => {
  cartModal.style.display = "none";
});

cartModal.addEventListener("click", event => {
  if (event.target === cartModal) {
    cartModal.style.display = "none";
  }
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

accountBtn.addEventListener("click", () => {
  alert("Bạn chưa đăng nhập tài khoản.");
});

// Chạy lần đầu khi tải trang
renderProducts(products);
renderCart();
