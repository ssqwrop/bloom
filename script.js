let cart = [];

if (localStorage.getItem("cart") !== null) {
    cart = JSON.parse(localStorage.getItem("cart"));
}

function addToCart(name, price, img) {
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].count = cart[i].count + 1;
            found = true;
        }
    }

    if (found === false) {
        cart.push({
            name: name,
            price: price,
            img: img,
            count: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Букет добавлен в корзину!");
}

function showCart() {
    let box = document.getElementById("cart-items");

    if (box === null) {
        return;
    }

    box.innerHTML = "";
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        total = total + item.price * item.count;

        box.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="Букет">
                <div class="item-info">
                    <p class="item-name">${item.name}</p>
                    <p class="item-price">${item.price}₽</p>
                    <div class="item-count">
                        <button onclick="changeCount(${i}, -1)">-</button>
                        <span>${item.count}</span>
                        <button onclick="changeCount(${i}, 1)">+</button>
                    </div>
                </div>
                <div class="item-delete" onclick="deleteItem(${i})">✕</div>
            </div>
        `;
    }

    if (cart.length === 0) {
        box.innerHTML = "<p>Корзина пока пустая</p>";
    }

    let delivery = 300;
    if (total >= 5000) {
        delivery = 0;
    }

    if (cart.length === 0) {
        delivery = 0;
    }

    let allTotal = total + delivery;

    document.getElementById("total-items").innerHTML = total + "₽";
    document.getElementById("total-delivery").innerHTML = delivery + " ₽";
    document.getElementById("total-all").innerHTML = allTotal + " ₽";
}

function changeCount(index, delta) {
    cart[index].count = cart[index].count + delta;

    if (cart[index].count <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function deleteItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

showCart();