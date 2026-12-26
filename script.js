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

function showCategory(category) {
    const result = document.getElementById("result");
    const items = catalogData[category] || [];

    const cardsHtml = items.map((flavor, index) => {
        const num = String(index + 1).padStart(2, "0");

        return `
            <div class="demo-card">
                <span>${num}</span>
                <h3>${flavor}</h3>
                <p>${category}</p>
            </div>
        `;
    }).join("");

    result.innerHTML = `
        <div class="category-page">
            <button class="back-button" onclick="goHome()">
                ← Назад
            </button>

            <p class="subtitle">CATEGORY</p>
            <h2>${category}</h2>

            ${cardsHtml}
        </div>
    `;

    document.querySelector(".catalog h2").style.display = "none";
    document.querySelector(".categories").style.display = "none";
}

function goHome() {
    document.getElementById("result").innerHTML = "";

    document.querySelector(".catalog h2").style.display = "block";
    document.querySelector(".categories").style.display = "grid";
}