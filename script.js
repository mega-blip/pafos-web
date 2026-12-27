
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

const LINES = {
    "1": { name: "Сокольническая", color: "#EF161E" },
    "2": { name: "Замоскворецкая", color: "#2DBE64" },
    "3": { name: "Арбатско-Покровская", color: "#0078BF" },
    "4": { name: "Филёвская", color: "#00BFFF" },
    "5": { name: "Кольцевая", color: "#8D5B4C" },
    "6": { name: "Калужско-Рижская", color: "#F58220" },
    "7": { name: "Таганско-Краснопресненская", color: "#8E479B" },
    "8": { name: "Калининская", color: "#FFD600" },
    "8A": { name: "Солнцевская", color: "#FFE600" },
    "9": { name: "Серпуховско-Тимирязевская", color: "#A1A7B3" },
    "10": { name: "Люблинско-Дмитровская", color: "#B2D235" },
    "11": { name: "Большая кольцевая", color: "#79CDCD" },
    "12": { name: "Бутовская", color: "#A1D8E6" },
    "14": { name: "МЦК", color: "#FFFFFF" },
    "15": { name: "Некрасовская", color: "#DE64A1" },
    "16": { name: "Троицкая", color: "#007A66" }
};

const METRO_STATIONS = [
    ["Авиамоторная", "8"], ["Авиамоторная", "11"], ["Автозаводская", "2"], ["Автозаводская", "14"],
    ["Академическая", "6"], ["Академическая", "16"], ["Александровский сад", "4"], ["Алексеевская", "6"],
    ["Алма-Атинская", "2"], ["Алтуфьево", "9"], ["Андроновка", "14"], ["Аникеевка", "14"],
    ["Аннино", "9"], ["Арбатская", "3"], ["Арбатская", "4"], ["Аэропорт", "2"],
    ["Бабушкинская", "6"], ["Багратионовская", "4"], ["Балтийская", "14"], ["Баррикадная", "7"],
    ["Бауманская", "3"], ["Беговая", "7"], ["Белокаменная", "14"], ["Беломорская", "2"],
    ["Белорусская", "2"], ["Белорусская", "5"], ["Беляево", "6"], ["Бескудниково", "10"],
    ["Бибирево", "9"], ["Библиотека имени Ленина", "1"], ["Битцевский парк", "6"], ["Борисово", "10"],
    ["Боровицкая", "9"], ["Ботанический сад", "6"], ["Ботанический сад", "14"], ["Братиславская", "10"],
    ["Бульвар адмирала Ушакова", "12"], ["Бульвар Дмитрия Донского", "9"], ["Бульвар Рокоссовского", "1"],
    ["Бунинская аллея", "12"], ["Бутырская", "10"], ["ВДНХ", "6"], ["Варшавская", "11"],
    ["Вавиловская", "16"], ["Верхние котлы", "14"], ["Верхние Лихоборы", "10"], ["Владыкино", "9"],
    ["Владыкино", "14"], ["Водный стадион", "2"], ["Войковская", "2"], ["Волгоградский проспект", "7"],
    ["Волжская", "10"], ["Волоколамская", "3"], ["Воробьёвы горы", "1"], ["Выставочная", "4"],
    ["Выхино", "7"], ["Говорово", "8A"], ["Грачёвская", "10"], ["Деловой центр", "4"],
    ["Деловой центр", "8A"], ["Деловой центр", "11"], ["Депо", "10"], ["Динамо", "2"],
    ["Дмитровская", "9"], ["Добрынинская", "5"], ["Домодедовская", "2"], ["Достоевская", "10"],
    ["Дубровка", "10"], ["Дубровка", "14"], ["ЗИЛ", "14"], ["ЗИЛ", "16"],
    ["Зорге", "14"], ["Зюзино", "11"], ["Зябликово", "2"], ["Измайловская", "3"],
    ["Измайлово", "14"], ["Калужская", "6"], ["Калужская", "11"], ["Кантемировская", "2"],
    ["Каховская", "11"], ["Каширская", "2"], ["Каширская", "11"], ["Киевская", "3"],
    ["Киевская", "4"], ["Киевская", "5"], ["Китай-город", "6"], ["Китай-город", "7"],
    ["Кожуховская", "10"], ["Коломенская", "2"], ["Коммунарка", "1"], ["Коммунарка", "16"],
    ["Комсомольская", "1"], ["Комсомольская", "5"], ["Коньково", "6"], ["Коптево", "14"],
    ["Корниловская", "16"], ["Косино", "15"], ["Котельники", "7"], ["Красногвардейская", "2"],
    ["Краснопресненская", "5"], ["Красносельская", "1"], ["Красные ворота", "1"], ["Крестьянская застава", "10"],
    ["Кропоткинская", "1"], ["Крылатское", "3"], ["Крымская", "14"], ["Кузнецкий мост", "7"],
    ["Кузьминки", "7"], ["Кунцевская", "3"], ["Кунцевская", "4"], ["Кунцевская", "11"],
    ["Курская", "3"], ["Курская", "5"], ["Кутузовская", "4"], ["Кутузовская", "14"],
    ["Лабораторная", "14"], ["Ленинский проспект", "6"], ["Лермонтовский проспект", "7"], ["Лесопарковая", "12"],
    ["Лианозово", "10"], ["Лихоборы", "14"], ["Локомотив", "14"], ["Ломоносовский проспект", "8A"],
    ["Лубянка", "1"], ["Лужники", "14"], ["Лухмановская", "15"], ["Люблино", "10"],
    ["Марксистская", "8"], ["Марьина роща", "10"], ["Марьина роща", "11"], ["Марьино", "10"],
    ["Маяковская", "2"], ["Медведково", "6"], ["Международная", "4"], ["Менделеевская", "9"],
    ["Минская", "8A"], ["Митино", "3"], ["Мичуринский проспект", "8A"], ["Мичуринский проспект", "11"],
    ["Молодёжная", "3"], ["Мнёвники", "11"], ["Нагатинская", "9"], ["Нагатинский затон", "11"],
    ["Нагорная", "9"], ["Народное ополчение", "11"], ["Нахимовский проспект", "9"], ["Нижегородская", "11"],
    ["Нижегородская", "14"], ["Нижегородская", "15"], ["Новогиреево", "8"], ["Новодачная", "10"],
    ["Новокосино", "8"], ["Новокузнецкая", "2"], ["Новопеределкино", "8A"], ["Новослободская", "5"],
    ["Новохохловская", "14"], ["Новоясеневская", "6"], ["Новые Черёмушки", "6"], ["Окская", "15"],
    ["Октябрьская", "5"], ["Октябрьская", "6"], ["Октябрьское поле", "7"], ["Ольховая", "1"],
    ["Орехово", "2"], ["Отрадное", "9"], ["Охотный ряд", "1"], ["Павелецкая", "2"],
    ["Павелецкая", "5"], ["Парк культуры", "1"], ["Парк культуры", "5"], ["Парк Победы", "3"],
    ["Парк Победы", "8A"], ["Партизанская", "3"], ["Первомайская", "3"], ["Перово", "8"],
    ["Петровский парк", "11"], ["Петровско-Разумовская", "9"], ["Петровско-Разумовская", "10"], ["Печатники", "10"],
    ["Печатники", "11"], ["Пионерская", "4"], ["Планерная", "7"], ["Площадь Гагарина", "14"],
    ["Площадь Ильича", "8"], ["Площадь Революции", "3"], ["Полежаевская", "7"], ["Полянка", "9"],
    ["Пражская", "9"], ["Преображенская площадь", "1"], ["Прокшино", "1"], ["Проспект Вернадского", "1"],
    ["Проспект Вернадского", "11"], ["Проспект Мира", "5"], ["Проспект Мира", "6"], ["Пушкинская", "7"],
    ["Пятницкое шоссе", "3"], ["Раменки", "8A"], ["Рассказовка", "8A"], ["Речной вокзал", "2"],
    ["Рижская", "6"], ["Рижская", "11"], ["Римская", "10"], ["Ростокино", "14"],
    ["Рублёво-Архангельское", "16"], ["Румянцево", "1"], ["Рязанский проспект", "7"], ["Савёловская", "9"],
    ["Савёловская", "11"], ["Саларьево", "1"], ["Свиблово", "6"], ["Севастопольская", "9"],
    ["Селигерская", "10"], ["Семёновская", "3"], ["Серпуховская", "9"], ["Сити", "4"],
    ["Славянский бульвар", "3"], ["Смоленская", "3"], ["Смоленская", "4"], ["Сокол", "2"],
    ["Сокольники", "1"], ["Сокольники", "11"], ["Солнцево", "8A"], ["Спартак", "7"],
    ["Спортивная", "1"], ["Сретенский бульвар", "10"], ["Стахановская", "15"], ["Строгино", "3"],
    ["Студенческая", "4"], ["Суворовская", "5"], ["Сухаревская", "6"], ["Сходненская", "7"],
    ["Тверская", "2"], ["Театральная", "2"], ["Текстильщики", "7"], ["Текстильщики", "11"],
    ["Тёплый Стан", "6"], ["Тимирязевская", "9"], ["Третьяковская", "6"], ["Третьяковская", "8"],
    ["Тропарёво", "1"], ["Трубная", "10"], ["Тульская", "9"], ["Тургеневская", "6"],
    ["Тушинская", "7"], ["Угрешская", "14"], ["Улица 1905 года", "7"], ["Улица академика Янгеля", "9"],
    ["Улица Горчакова", "12"], ["Улица Дмитриевского", "15"], ["Улица Скобелевская", "12"], ["Улица Старокачаловская", "12"],
    ["Университет", "1"], ["Университет дружбы народов", "16"], ["Филатов Луг", "1"], ["Фили", "4"],
    ["Филёвский парк", "4"], ["Фонвизинская", "10"], ["Фрунзенская", "1"], ["Царицыно", "2"],
    ["Цветной бульвар", "9"], ["Черкизовская", "1"], ["Черкизовская", "14"], ["Чертановская", "9"],
    ["Чеховская", "7"], ["Чистые пруды", "1"], ["Чкаловская", "10"], ["Хорошёво", "14"],
    ["Хорошёвская", "11"], ["Шаболовская", "6"], ["Шелепиха", "14"], ["Шипиловская", "10"],
    ["Шоссе Энтузиастов", "8"], ["Шоссе Энтузиастов", "14"], ["Щёлковская", "3"], ["Щукинская", "7"],
    ["Электрозаводская", "3"], ["Электрозаводская", "11"], ["Юго-Восточная", "15"], ["Юго-Западная", "1"],
    ["Южная", "9"], ["Ярославская", "10"], ["Ясенево", "6"]
].map(([station, line]) => ({
    station: station.trim(),
    line,
    lineName: LINES[line]?.name || "",
    color: LINES[line]?.color || "#438BFF"
}));

let currentOrder = {
    category: "",
    flavor: "",
    delivery: "pickup",
    selectedStation: null
};

const result = document.getElementById("result");
const categoriesElement = document.getElementById("categories");
const catalogTitle = document.getElementById("catalog-title");

let orderSending = false;

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function showCategory(category) {
    if (!catalogData[category] || !result) return;

    orderSending = false;

    const items = catalogData[category];

    result.innerHTML = `
        <div class="category-page">
            <button type="button" class="back-button" data-action="home">
                ← Назад
            </button>
            <p class="subtitle">CATEGORY</p>
            <h2>${escapeHtml(category)}</h2>

            ${items.map((flavor, index) => `
                <button type="button"
                    class="demo-card flavor-btn"
                    data-action="open-order"
                    data-category="${escapeHtml(category)}"
                    data-flavor="${escapeHtml(flavor)}">
                    <span>${String(index + 1).padStart(2, "0")}</span>
                    <h3>${escapeHtml(flavor)}</h3>
                    <p>Выбрать →</p>
                </button>
            `).join("")}
        </div>
    `;

    if (catalogTitle) catalogTitle.style.display = "none";
    if (categoriesElement) categoriesElement.style.display = "none";
}

function openOrder(category, flavor) {
    if (!catalogData[category]?.includes(flavor) || !result) return;

    orderSending = false;

    currentOrder = {
        category,
        flavor,
        delivery: "pickup",
        selectedStation: null
    };

    result.innerHTML = `
        <div class="category-page">
            <button type="button" class="back-button" data-action="back">
                ← К вкусам
            </button>

            <p class="subtitle">${escapeHtml(category)}</p>
            <h2>${escapeHtml(flavor)}</h2>

            <div class="order-box">
                <p class="order-label">Способ получения</p>

                <button type="button"
                    class="delivery-option active"
                    id="opt-pickup"
                    data-delivery="pickup">
                    <strong>Самовывоз</strong>
                    <small>м. Дмитровская — бесплатно</small>
                </button>

                <button type="button"
                    class="delivery-option"
                    id="opt-delivery"
                    data-delivery="delivery">
                    <strong>Доставка до метро</strong>
                    <small>+250 ₽</small>
                </button>

                <div id="metro-wrap" class="metro-wrap" hidden>
                    <p class="order-label">Выберите станцию метро</p>

                    <div class="autocomplete">
                        <input
                            type="text"
                            id="metro-input"
                            class="metro-input"
                            placeholder="Начните вводить станцию"
                            autocomplete="off"
                        >

                        <div class="suggestions"
                            id="metro-suggestions"
                            hidden>
                        </div>
                    </div>

                    <div class="selected-station"
                        id="selected-station"
                        hidden>
                    </div>
                </div>

                <div class="comment-section">
                    <p class="order-label">
                        💬 Комментарий к заказу (необязательно)
                    </p>

                    <textarea
                        id="order-comment"
                        class="metro-input comment-input"
                        placeholder="Напишите дополнительную информацию..."
                        maxlength="300"
                        rows="3"></textarea>

                    <small class="comment-hint">До 300 символов</small>
                </div>

                <button type="button"
                    class="submit-order"
                    id="submit-order-btn"
                    data-action="submit">
                    Оформить заказ
                </button>

                <div class="status-banner" id="status-banner" hidden></div>
            </div>
        </div>
    `;
}

function selectDelivery(type) {
    if (orderSending) return;
    if (type !== "pickup" && type !== "delivery") return;

    currentOrder.delivery = type;
    currentOrder.selectedStation = null;

    const pickup = document.getElementById("opt-pickup");
    const delivery = document.getElementById("opt-delivery");
    const metroWrap = document.getElementById("metro-wrap");
    const banner = document.getElementById("status-banner");

    if (!pickup || !delivery || !metroWrap) return;

    pickup.classList.toggle("active", type === "pickup");
    delivery.classList.toggle("active", type === "delivery");

    metroWrap.hidden = type !== "delivery";

    const input = document.getElementById("metro-input");
    const suggestions = document.getElementById("metro-suggestions");

    if (input) input.value = "";
    if (suggestions) {
        suggestions.hidden = true;
        suggestions.innerHTML = "";
    }

    updateSelectedStationView();

    if (banner) {
        banner.hidden = true;
        banner.className = "status-banner";
        banner.textContent = "";
    }

    if (type === "delivery" && input) {
        input.focus();
    }
}

function renderLineBadge(line, color) {
    const darkText = line === "8" || line === "8A" || line === "14";
    const textColor = darkText ? "#080B12" : "#FFFFFF";

    return `
        <span class="line-badge"
            style="background:${color};color:${textColor}">
            ${escapeHtml(line)}
        </span>
    `;
}

function handleMetroInput(rawValue) {
    const query = rawValue.trim().toLowerCase();
    const box = document.getElementById("metro-suggestions");

    currentOrder.selectedStation = null;
    updateSelectedStationView();

    if (!box) return;

    if (!query) {
        box.hidden = true;
        box.innerHTML = "";
        return;
    }

    const startsWith = METRO_STATIONS.filter(station =>
        station.station.toLowerCase().startsWith(query)
    );

    const includes = METRO_STATIONS.filter(station =>
        !station.station.toLowerCase().startsWith(query) &&
        station.station.toLowerCase().includes(query)
    );

    const matches = [...startsWith, ...includes].slice(0, 12);

    if (matches.length === 0) {
        box.innerHTML = `
            <div class="suggestion-empty">
                Станция не найдена
            </div>
        `;
        box.hidden = false;
        return;
    }

    box.innerHTML = matches.map(station => {
        const index = METRO_STATIONS.indexOf(station);

        return `
            <button type="button"
                class="suggestion-item"
                data-station-index="${index}">
                ${renderLineBadge(station.line, station.color)}

                <span class="suggestion-name">
                    <strong>${escapeHtml(station.station)}</strong>
                    <small>${escapeHtml(station.lineName)}</small>
                </span>
            </button>
        `;
    }).join("");

    box.hidden = false;
}

function pickStation(index) {
    if (orderSending) return;

    const station = METRO_STATIONS[index];

    if (!station) return;

    currentOrder.selectedStation = station;

    const input = document.getElementById("metro-input");
    const box = document.getElementById("metro-suggestions");

    if (input) input.value = station.station;
    if (box) box.hidden = true;

    updateSelectedStationView();
}

function updateSelectedStationView() {
    const element = document.getElementById("selected-station");

    if (!element) return;

    const station = currentOrder.selectedStation;

    if (!station) {
        element.hidden = true;
        element.innerHTML = "";
        return;
    }

    element.innerHTML = `
        ${renderLineBadge(station.line, station.color)}
        <span>
            м. ${escapeHtml(station.station)}
            · ${escapeHtml(station.lineName)}
            (+250 ₽)
        </span>
    `;

    element.hidden = false;
}

function showStatus(message, type = "") {
    const banner = document.getElementById("status-banner");

    if (!banner) return;

    banner.hidden = false;
    banner.className = "status-banner" + (type ? ` ${type}` : "");
    banner.textContent = message;
}


async function submitOrder() {
    if (orderSending) return;

    if (!currentOrder.category || !currentOrder.flavor) {
        alert("Сначала выберите категорию и вкус.");
        return;
    }

    if (!tg || !tg.initData) {
        showStatus(
            "Открой каталог через Telegram, чтобы оформить заказ.",
            "error"
        );
        return;
    }

    let metro = "м. Дмитровская";
    let line = "";
    let lineName = "";
    let deliveryText = "Самовывоз (м. Дмитровская)";
    let extraPrice = 0;

    if (currentOrder.delivery === "delivery") {
        const input = document.getElementById("metro-input");
        const matched = currentOrder.selectedStation;

        if (
            !matched ||
            matched.station.toLowerCase() !==
            input?.value.trim().toLowerCase()
        ) {
            showStatus("Выберите станцию из списка.", "error");
            return;
        }

        metro = `м. ${matched.station}`;
        line = matched.line;
        lineName = matched.lineName;
        deliveryText = `Доставка до ${metro} (${line} ветка — ${lineName})`;
        extraPrice = 250;
    }

    const payload = {
        category: currentOrder.category,
        flavor: currentOrder.flavor,
        delivery: currentOrder.delivery,
        delivery_text: deliveryText,
        metro,
        line,
        line_name: lineName,
        extra_price: extraPrice,
        comment:
            document.getElementById("order-comment")?.value.trim() ||
            "Без комментария"
    };

    const button = document.getElementById("submit-order-btn");

    orderSending = true;

    if (button) {
        button.disabled = true;
        button.textContent = "Отправляем...";
    }

    try {
        const response = await fetch(
            "https://snowy-unit-63b4.mega-289.workers.dev/order",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-Telegram-Init-Data": tg.initData
                },
                body: JSON.stringify(payload)
            }
        );

        const result = await response.json();

        if (!response.ok || !result.ok) {
            throw new Error(
                result.error || "Не удалось отправить заказ."
            );
        }

        showStatus(
            "✅ Заказ отправлен! Ожидайте, с вами скоро свяжутся.",
            "done"
        );

    } catch (error) {
        console.error("Ошибка отправки заказа:", error);

        showStatus(
            error.message || "Ошибка соединения. Попробуйте ещё раз.",
            "error"
        );

    } finally {
        orderSending = false;

        if (button) {
            button.disabled = false;
            button.textContent = "Оформить заказ";
        }
    }
}

}
function goHome() {
    if (!result) return;

    orderSending = false;
    currentOrder = {
        category: "",
        flavor: "",
        delivery: "pickup",
        selectedStation: null
    };

    result.innerHTML = "";

    if (catalogTitle) catalogTitle.style.display = "block";
    if (categoriesElement) categoriesElement.style.display = "grid";
}

// Единый обработчик нажатий
document.addEventListener("click", event => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const categoryButton = target.closest("[data-category]");

    if (categoryButton && categoryButton.classList.contains("category")) {
        showCategory(categoryButton.dataset.category);
        return;
    }

    const stationButton = target.closest("[data-station-index]");

    if (stationButton) {
        pickStation(Number(stationButton.dataset.stationIndex));
        return;
    }

    const deliveryButton = target.closest("[data-delivery]");

    if (deliveryButton) {
        selectDelivery(deliveryButton.dataset.delivery);
        return;
    }

    const actionButton = target.closest("[data-action]");

    if (!actionButton) return;

    const action = actionButton.dataset.action;

    if (action === "home") {
        goHome();
    } else if (action === "back") {
        showCategory(currentOrder.category);
    } else if (action === "open-order") {
        openOrder(
            actionButton.dataset.category,
            actionButton.dataset.flavor
        );
    } else if (action === "submit") {
        submitOrder();
    }
});

// Обработчик ввода станции
document.addEventListener("input", event => {
    if (event.target?.id === "metro-input") {
        handleMetroInput(event.target.value);
    }
});

// Закрытие подсказок при клике вне поля
document.addEventListener("click", event => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const autocomplete = target.closest(".autocomplete");

    if (!autocomplete) {
        const box = document.getElementById("metro-suggestions");

        if (box) box.hidden = true;
    }
});
