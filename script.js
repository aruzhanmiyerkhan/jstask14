// Данные просто вставил в начало, как в ТЗ
const data = [
    { "name": "Waffle with Berries", "category": "Waffle", "price": 6.50 },
    { "name": "Vanilla Bean Crème Brûlée", "category": "Crème Brûlée", "price": 7.00 },
    { "name": "Macaron Mix of Five", "category": "Macaron", "price": 8.00 }
    // ... и так далее
];

let cart = []; // Глобальная корзина

// Рисуем товары
function renderProducts() {
    let productsHTML = "";
    for (let i = 0; i < data.length; i++) {
        let item = data[i];
        // Проверяем, есть ли товар в корзине, чтобы сменить кнопку
        let cartItem = null;
        for (let j = 0; j < cart.length; j++) {
            if (cart[j].name == item.name) { // Используем == для трушности
                cartItem = cart[j];
            }
        }

        productsHTML += `
            <div class="product-item">
                <img src="./images/${item.name}.jpg" class="${cartItem ? 'selected-border' : ''}">
                ${cartItem 
                    ? `<div class="qty-btn">
                        <button onclick="updateQty('${item.name}', -1)">-</button>
                        <span>${cartItem.quantity}</span>
                        <button onclick="updateQty('${item.name}', 1)">+</button>
                       </div>`
                    : `<button class="add-to-cart" onclick="addToCart(${i})">Add to Cart</button>`
                }
                <p class="cat">${item.category}</p>
                <p class="name">${item.name}</p>
                <p class="price">$${item.price.toFixed(2)}</p>
            </div>
        `;
    }
    document.getElementById("products-list").innerHTML = productsHTML;
}

// Добавить в корзину
function addToCart(index) {
    let product = data[index];
    cart.push({
        name: product.name,
        price: product.price,
        quantity: 1
    });
    renderProducts();
    renderCart();
}

// Обновить количество
function updateQty(name, change) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].quantity += change;
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }
        }
    }
    renderProducts();
    renderCart();
}

// Рисуем корзину
function renderCart() {
    let cartDiv = document.getElementById("cart-container");
    if (cart.length == 0) {
        cartDiv.innerHTML = `<h2>Your Cart (0)</h2><img src="empty-cart.svg"><p>Your added items will appear here</p>`;
        return;
    }

    let total = 0;
    let itemsHTML = `<h2>Your Cart (${cart.length})</h2>`;
    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let subtotal = item.price * item.quantity;
        total += subtotal;
        itemsHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <span>${item.quantity}x @ $${item.price.toFixed(2)} $${subtotal.toFixed(2)}</span>
                <button onclick="removeItem('${item.name}')">x</button>
            </div>
        `;
    }
    itemsHTML += `<div class="total">Order Total: $${total.toFixed(2)}</div>`;
    itemsHTML += `<button class="btn-confirm" onclick="confirmOrder()">Confirm Order</button>`;
    cartDiv.innerHTML = itemsHTML;
}

function removeItem(name) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart.splice(i, 1);
        }
    }
    renderProducts();
    renderCart();
}

function confirmOrder() {
    document.getElementById("modal").style.display = "block";
    // Тут еще логика заполнения summary через innerHTML...
}

function resetOrder() {
    cart = [];
    document.getElementById("modal").style.display = "none";
    renderProducts();
    renderCart();
}

// Первый запуск
renderProducts();
renderCart();