const medicines = [
    {
        name: "Парацетамол",
        aliases: ["paracetamol", "парацетамол", "paratsetamol"],
        description: "Обезболивающее и жаропонижающее средство",
        pharmacies: [
            { name: "Аптека №1", price: 8000 },
            { name: "Аптека №2", price: 9500 },
            { name: "Аптека №3", price: 7500 }
        ]
    },
    {
        name: "Ибупрофен",
        aliases: ["ibuprofen", "ибупрофен", "ibuprofen"],
        description: "Противовоспалительное средство",
        pharmacies: [
            { name: "Аптека №1", price: 15000 },
            { name: "Аптека №2", price: 13500 },
            { name: "Аптека №3", price: 16000 }
        ]
    },
    {
        name: "Цитрамон",
        aliases: ["citramon", "цитрамон", "tsitramon"],
        description: "Комбинированный препарат",
        pharmacies: [
            { name: "Аптека №1", price: 6000 },
            { name: "Аптека №2", price: 7000 },
            { name: "Аптека №3", price: 5500 }
        ]
    }
];

// Нормализация поискового запроса
function normalize(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/ё/g, "е");
}

// Поиск лекарств
function searchMedicine() {
    const input = normalize(
        document.getElementById("medicineInput").value
    );

    const results = document.getElementById("searchResults");

    if (!input) {
        results.innerHTML = "<p>Введите название лекарства.</p>";
        return;
    }
    // Получаем товары, добавленные через кабинет аптеки
const savedProducts = JSON.parse(
    localStorage.getItem("dariTapProducts") || "[]"
);

// Преобразуем товары в формат поисковой системы
const pharmacyMedicines = savedProducts.map(product => ({
    name: product.name,
    aliases: [product.name],
    description: "Товар добавлен аптекой через DariTap",
    pharmacies: [
        {
            name: "Моя аптека",
            price: Number(product.price),
            available: product.available
        }
    ]
}));

// Объединяем демонстрационные и добавленные товары
const allMedicines = [...medicines, ...pharmacyMedicines];

    const found = allMedicines.filter(medicine => {
        const names = [medicine.name, ...medicine.aliases];

        return names.some(name =>
            normalize(name).includes(input)
        );
    });

    if (found.length === 0) {
        results.innerHTML = `
            <div style="
                background: white;
                padding: 25px;
                border-radius: 12px;
                max-width: 650px;
                margin: auto;
            ">
                <h3>Лекарство не найдено</h3>
                <p>Попробуйте проверить название или ввести его по-другому.</p>
            </div>
        `;
        return;
    }

    results.innerHTML = found.map(medicine => {
        const sortedPharmacies = [...medicine.pharmacies]
    .sort((a, b) =>
        (a.available === false) - (b.available === false) ||
        a.price - b.price
    );
        return `
            <div style="
                background: white;
                padding: 25px;
                margin: 15px auto;
                max-width: 650px;
                border-radius: 14px;
                text-align: left;
                border: 1px solid #e8eef1;
            ">
                <h3>${medicine.name}</h3>

                <p style="color: #607785; margin-top: 8px;">
                    ${medicine.description}
                </p>

                <h4 style="margin-top: 20px;">
                    Цены в аптеках
                </h4>

                ${sortedPharmacies.map((pharmacy, index) => `
                    <div style="
                        display: flex;
                        justify-content: space-between;
                        padding: 12px 0;
                        border-bottom: 1px solid #eee;
                        gap: 10px;
                    ">
                        <span>
                            ${pharmacy.name}
                            ${index === 0 ? "⭐" : ""}
                        </span>

                        <strong>
    ${pharmacy.available === false
        ? "Нет в наличии"
        : pharmacy.price.toLocaleString("ru-RU") + " сум"}
</strong>
                    </div>
                `).join("")}

                <p style="
                    margin-top: 15px;
                    font-size: 12px;
                    color: #a0aab0;
                ">
                    Демонстрационные данные. Цены не являются актуальными.
                </p>
            </div>
        `;
    }).join("");
}

// Поиск при нажатии Enter
document.getElementById("medicineInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchMedicine();
        }
    });
