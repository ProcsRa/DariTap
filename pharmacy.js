
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

// Получаем сохранённые товары
let products = JSON.parse(
    localStorage.getItem("dariTapProducts") || "[]"
);

// Отображение товаров
function displayProducts() {
    productList.innerHTML = "";

    if (products.length === 0) {
        productList.innerHTML = "<p>Пока нет добавленных товаров.</p>";
        return;
    }

    products.forEach((product, index) => {
        productList.innerHTML += `
            <div class="category" style="margin-top: 15px; text-align: left;">
                <h3>${product.name}</h3>
                <p>Цена: ${product.price.toLocaleString("ru-RU")} сум</p>
                <p>${product.available ? "В наличии" : "Нет в наличии"}</p>

                <button onclick="deleteProduct(${index})">
                    Удалить
                </button>
            </div>
        `;
    });
}

// Добавление товара
productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const available =
        document.getElementById("productAvailability").value === "true";

    if (!name || !Number.isFinite(price) || price <= 0) {
        alert("Проверьте название и цену.");
        return;
    }

    products.push({
        name: name,
        price: price,
        available: available
    });

    localStorage.setItem("dariTapProducts", JSON.stringify(products));

    productForm.reset();
    displayProducts();

    alert("Препарат добавлен!");
});

// Удаление товара
function deleteProduct(index) {
    products.splice(index, 1);

    localStorage.setItem("dariTapProducts", JSON.stringify(products));

    displayProducts();
}

displayProducts();
