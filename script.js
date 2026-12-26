const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const catalogData = {
    TURBO: [
        "Киви лимон",
        "Персик личи",
        "Арбуз",
        "Сладкая мята",
        "Кислый виноград",
        "Клубника кактус",
        "Дабл манго",
        "Дабл вишня",
        "Ежевичный леденец",
        "Черника малина лимон"
    ],
    SMART: [
        "Черника малина лимон",
        "Лимончелло",
        "Ежевика содовая",
        "Мультифрукт",
        "Голубика содовая",
        "Тропический",
        "Клюква содовая",
        "Вишня кола",
        "Ягодный йогурт",
        "Клюква виноград",
        "Грейпфрут",
        "Черная смородина содовая",
        "Ягодный скитлс",
        "Мармеладные мишки",
        "Клубника киви лимон",
        "Кокосовое мороженое",
        "Дикие ягоды"
    ]
};

let currentOrder = {
    category: "",
    flavor: "",
    delivery: "pickup",
    metro: "м. Дмитровская"
};

function showCategory(category) {
    const result = document.getElementById("result");
    const items = catalogData[category] || [];

    const cardsHtml = items.map((flavor, index) => {
        const num = String(index + 1).padStart(2, "0");

        return `
            <button class="demo-card flavor-btn" onclick="openOrder('${category}', '${flavor}')">
                <span>${num}</span>
                <h3>${flavor}</h3>
                <p>Выбрать →</p>
            </button>
        `;
    }).join("");

    result.innerHTML = `
        <div class="category-page">
            <button class="back-button" onclick="goHome()">← Назад</button>
            <p class="subtitle">CATEGORY</p>
            <h2>${category}</h2>
            ${cardsHtml}
        </div>
    `;

    document.querySelector(".catalog h2").style.display = "none";
    document.querySelector(".categories").style.display = "none";
}

function openOrder(category, flavor) {
    currentOrder = {
        category,
        flavor,
        delivery: "pickup",
        metro: "м. Дмитровская"
    };

    const result = document.getElementById("result");

    result.innerHTML = `
        <div class="category-page">
            <button class="back-button" onclick="showCategory('${category}')">← К вкусам</button>
            <p class="subtitle">${category}</p>
            <h2>${flavor}</h2>

            <div class="order-box">
                <p class="order-label">Способ получения</p>

                <button class="delivery-option active" id="opt-pickup" onclick="selectDelivery('pickup')">
                    <strong>Самовывоз</strong>
                    <small>м. Дмитровская — бесплатно</small>
                </button>

                <button class="delivery-option" id="opt-delivery" onclick="selectDelivery('delivery')">
                    <strong>Доставка до метро</strong>
                    <small>+250 ₽</small>
                </button>

                <div id="metro-wrap" style="display: none;">
                    <input
                        type="text"
                        id="metro-input"
                        class="metro-input"
                        placeholder="Введите станцию метро"
                    >
                </div>

                <button class="submit-order" onclick="submitOrder()">
                    Оформить заказ
                </button>
            </div>
        </div>
    `;
}

function selectDelivery(type) {
    currentOrder.delivery = type;

    const pickupBtn = document.getElementById("opt-pickup");
    const deliveryBtn = document.getElementById("opt-delivery");
    const metroWrap = document.getElementById("metro-wrap");

    if (type === "pickup") {
        pickupBtn.classList.add("active");
        deliveryBtn.classList.remove("active");
        metroWrap.style.display = "none";
    } else {
        deliveryBtn.classList.add("active");
        pickupBtn.classList.remove("active");
        metroWrap.style.display = "block";
    }
}

function submitOrder() {
    let metro = "м. Дмитровская";
    let deliveryText = "Самовывоз (м. Дмитровская)";
    let extraPrice = 0;

    if (currentOrder.delivery === "delivery") {
        const input = document.getElementById("metro-input").value.trim();
        if (!input) {
            alert("Укажите станцию метро");
            return;
        }
        metro = input;
        deliveryText = `Доставка до метро: ${metro}`;
        extraPrice = 250;
    }

    const payload = {
        category: currentOrder.category,
        flavor: currentOrder.flavor,
        delivery: currentOrder.delivery,
        delivery_text: deliveryText,
        metro: metro,
        extra_price: extraPrice
    };

    if (tg) {
        tg.sendData(JSON.stringify(payload));
    } else {
        alert(`Тест заказа:\n${payload.category} — ${payload.flavor}\n${payload.delivery_text}\nДоплата: ${payload.extra_price} ₽`);
    }
}

function goHome() {
    document.getElementById("result").innerHTML = "";

    document.querySelector(".catalog h2").style.display = "block";
    document.querySelector(".categories").style.display = "grid";
}