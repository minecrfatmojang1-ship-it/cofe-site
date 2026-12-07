
"use strict";

// ========================================
// НАСТРОЙКИ
// ========================================

const EMAIL_ENDPOINT =
    "https://formsubmit.co/ajax/fyudid4@gmail.com";

const TELEGRAM_USERNAME = "Irvidien";

// ========================================
// МЕНЮ КОФЕЙНИ
// ========================================

const menu = [
    {
        id: "espresso",
        name: "Эспрессо",
        desc: "Тёмный шоколад, орехи, плотное тело.",
        volume: "40 мл",
        price: 18000,
        bg: "#e6d8c3",
        coffee: "#56301e",
        cup: "#f5ead6",
        type: "small"
    },
    {
        id: "flat",
        name: "Флэт Уайт",
        desc: "Двойной эспрессо и шелковистое молоко.",
        volume: "200 мл",
        price: 28000,
        bg: "#d9e1d3",
        coffee: "#bc814d",
        cup: "#faf0d9",
        type: "latte"
    },
    {
        id: "raf",
        name: "Раф Солёная карамель",
        desc: "Сливки, карамель и щепотка морской соли.",
        volume: "300 мл",
        price: 35000,
        bg: "#ead3c5",
        coffee: "#c89b67",
        cup: "#f7e4ce",
        type: "latte"
    },
    {
        id: "matcha",
        name: "Матча-латте",
        desc: "Мягкий травяной вкус и нежная молочная пена.",
        volume: "300 мл",
        price: 34000,
        bg: "#dce5ce",
        coffee: "#77994d",
        cup: "#fff3da",
        type: "latte"
    },
    {
        id: "v60",
        name: "V60 Воронка",
        desc: "Чистый фильтр с фруктовой кислотностью.",
        volume: "250 мл",
        price: 30000,
        bg: "#e8ded0",
        coffee: "#794524",
        cup: "#f8e8cb",
        type: "small"
    },
    {
        id: "iced",
        name: "Айс-Латте",
        desc: "Холодное молоко, лёд и яркий эспрессо.",
        volume: "350 мл",
        price: 32000,
        bg: "#d5e1de",
        coffee: "#9e6540",
        cup: "#f3ead5",
        type: "iced"
    }
];

const $ = selector => document.querySelector(selector);

const money = number =>
    new Intl.NumberFormat("ru-RU").format(number) + " сум";

// ========================================
// SVG ИЛЛЮСТРАЦИИ НАПИТКОВ
// ========================================

function art(product, hero = false) {

    const id = product.id + (hero ? "hero" : "card");

    if (product.type === "iced") {
        return `
        <svg viewBox="0 0 320 260"
             role="img"
             aria-label="${product.name}">

            <defs>

                <linearGradient id="milk-${id}"
                    x1="0" y1="1" x2="0" y2="0">

                    <stop offset="0%"
                          stop-color="#f9edd8"/>

                    <stop offset="45%"
                          stop-color="#e6c79b"/>

                    <stop offset="100%"
                          stop-color="#84512f"/>

                </linearGradient>

                <linearGradient id="glass-${id}">

                    <stop offset="0%"
                          stop-color="#ffffff"
                          stop-opacity=".6"/>

                    <stop offset="50%"
                          stop-color="#ffffff"
                          stop-opacity=".05"/>

                    <stop offset="100%"
                          stop-color="#ffffff"
                          stop-opacity=".5"/>

                </linearGradient>

                <clipPath id="clip-${id}">
                    <path d="M108 48 L122 222
                             Q160 238 198 222 L212 48 Z"/>
                </clipPath>

            </defs>

            <ellipse cx="160" cy="239"
                     rx="69" ry="10"
                     fill="#1c1c1c" opacity=".12"/>

            <path d="M104 43 L118 225
                     Q160 244 202 225 L216 43 Z"
                  fill="#ffffff" opacity=".45"/>

            <g clip-path="url(#clip-${id})">

                <rect x="100" y="65"
                      width="120" height="175"
                      fill="url(#milk-${id})"/>

                <g fill="#fff" opacity=".35"
                   stroke="#fff" stroke-width="2">

                    <rect x="125" y="69"
                          width="32" height="32"
                          rx="7"
                          transform="rotate(18 140 85)"/>

                    <rect x="166" y="63"
                          width="31" height="33"
                          rx="7"
                          transform="rotate(-12 180 80)"/>

                    <rect x="146" y="103"
                          width="35" height="35"
                          rx="7"
                          transform="rotate(22 160 115)"/>

                </g>

                <rect x="100" y="40"
                      width="120" height="200"
                      fill="url(#glass-${id})"/>

            </g>

            <ellipse cx="160" cy="43"
                     rx="56" ry="13"
                     fill="#dcb68f"
                     stroke="#fff"
                     stroke-width="3"/>

            <ellipse cx="160" cy="45"
                     rx="48" ry="9"
                     fill="#96613b"/>

            <path d="M182 10 L175 110"
                  stroke="#315448"
                  stroke-width="8"
                  stroke-linecap="round"/>

            <path d="M116 75 L128 204"
                  stroke="#fff"
                  opacity=".65"
                  stroke-width="5"
                  stroke-linecap="round"/>

        </svg>`;
    }

    const small = product.type === "small";
    const radius = small ? 57 : 83;

    return `
    <svg viewBox="0 0 340 300"
         role="img"
         aria-label="${product.name}">

        <defs>

            <radialGradient id="saucer-${id}">

                <stop offset="0%"
                      stop-color="#ded5c5"/>

                <stop offset="70%"
                      stop-color="${product.cup}"/>

                <stop offset="100%"
                      stop-color="#cfc3af"/>

            </radialGradient>

            <radialGradient id="coffee-${id}">

                <stop offset="0%"
                      stop-color="${product.coffee}"/>

                <stop offset="82%"
                      stop-color="${product.coffee}"/>

                <stop offset="100%"
                      stop-color="#8b5d36"/>

            </radialGradient>

            <linearGradient id="cup-${id}">

                <stop offset="0%"
                      stop-color="#fffaf0"/>

                <stop offset="100%"
                      stop-color="${product.cup}"/>

            </linearGradient>

        </defs>

        <ellipse cx="170" cy="257"
                 rx="115" ry="17"
                 fill="#171c18" opacity=".16"/>

        <circle cx="170" cy="145" r="121"
                fill="url(#saucer-${id})"
                stroke="#d3c8b3"
                stroke-width="2"/>

        <circle cx="170" cy="145" r="105"
                fill="none"
                stroke="#b9aa91"
                opacity=".45"/>

        <path d="M${170 + radius - 4} 119
                 C${170 + radius + 65} 88,
                  ${170 + radius + 65} 201,
                  ${170 + radius - 4} 176"
              stroke="${product.cup}"
              stroke-width="17"
              fill="none"
              stroke-linecap="round"/>

        <circle cx="170" cy="145"
                r="${radius + 13}"
                fill="url(#cup-${id})"
                stroke="#ded3bf"
                stroke-width="2"/>

        <circle cx="170" cy="145"
                r="${radius + 4}"
                fill="#fff7e9"/>

        <circle cx="170" cy="145"
                r="${radius}"
                fill="url(#coffee-${id})"/>

        ${small ? `

            <circle cx="170" cy="145"
                    r="${radius - 5}"
                    fill="none"
                    stroke="#c19056"
                    stroke-width="5"
                    opacity=".7"/>

            <path d="M136 140 Q170 112 204 144"
                  fill="none"
                  stroke="#d1a573"
                  stroke-width="3"
                  opacity=".35"/>

        ` : `

            <g fill="#f7ebd2">

                <path d="M170 205
                         C135 181 105 158 125 141
                         Q146 124 170 150
                         Q194 124 215 141
                         C235 158 205 181 170 205Z"/>

                <path d="M170 160
                         C127 136 124 111 146 111
                         Q160 111 170 130
                         Q180 111 194 111
                         C216 111 213 136 170 160Z"/>

                <path d="M170 126
                         C143 107 145 89 158 94
                         Q168 97 170 107
                         Q172 97 182 94
                         C195 89 197 107 170 126Z"/>

            </g>

            <path d="M170 102 Q165 155 170 203"
                  stroke="${product.coffee}"
                  stroke-width="3"
                  fill="none"/>

        `}

        <g opacity=".8">

            <ellipse cx="55" cy="245"
                     rx="9" ry="15"
                     transform="rotate(-30 55 245)"
                     fill="#8d5937"/>

            <path d="M48 234 Q59 245 61 257"
                  stroke="#442b20"
                  stroke-width="2"
                  fill="none"/>

            <ellipse cx="82" cy="262"
                     rx="9" ry="14"
                     transform="rotate(35 82 262)"
                     fill="#a77049"/>

        </g>

    </svg>`;
}

// ========================================
// АНИМАЦИЯ КОФЕЙНЫХ ЗЁРЕН
// ========================================

function floatingBeans() {

    const bean = `
        <svg viewBox="0 0 60 85">

            <ellipse cx="30" cy="42"
                     rx="23" ry="35"
                     fill="#c88b65"
                     transform="rotate(20 30 42)"/>

            <path d="M37 12
                     C15 35 42 49 23 74"
                  fill="none"
                  stroke="#704a35"
                  stroke-width="5"
                  stroke-linecap="round"/>

        </svg>
    `;

    $("#floating").innerHTML = [1, 2, 3, 4]
        .map(number => `
            <div class="float f${number}">
                ${bean}
            </div>
        `)
        .join("");

    $("#heroArt").insertAdjacentHTML(
        "afterbegin",
        art(menu[1], true)
    );
}

// ========================================
// КОРЗИНА
// ========================================

let cart = {};
let busy = false;
let toastTimer;

const picks = {};

menu.forEach(product => {
    picks[product.id] = 1;
});

// Восстановление корзины

try {

    const saved = JSON.parse(
        localStorage.getItem("verde-cart") || "{}"
    );

    menu.forEach(product => {

        const quantity = Number(saved?.[product.id]);

        if (
            Number.isFinite(quantity) &&
            quantity >= 1
        ) {
            cart[product.id] = Math.min(
                99,
                Math.floor(quantity)
            );
        }

    });

} catch {
    cart = {};
}

// Подсчёт общей стоимости

function total() {

    return menu.reduce((sum, product) => {

        return sum +
            product.price * (cart[product.id] || 0);

    }, 0);
}

// Уведомления

function toast(message) {

    const element = $("#toast");

    element.textContent = message;

    element.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        element.classList.remove("show");

    }, 2800);
}

// Кнопки количества

function stepper(id, quantity, kind) {

    return `
        <div class="stepper">

            <button type="button"
                    data-kind="${kind}"
                    data-id="${id}"
                    data-delta="-1"
                    aria-label="Уменьшить количество">

                −

            </button>

            <span>${quantity}</span>

            <button type="button"
                    data-kind="${kind}"
                    data-id="${id}"
                    data-delta="1"
                    aria-label="Увеличить количество">

                +

            </button>

        </div>
    `;
}

// ========================================
// ОТОБРАЖЕНИЕ КАТАЛОГА
// ========================================

function renderMenu() {

    $("#products").innerHTML = menu.map(product => `

        <article class="product">

            <div class="product-art"
                 style="background:${product.bg}">

                <span class="tag">
                    ${product.volume}
                </span>

                ${art(product)}

            </div>

            <div class="product-body">

                <h3>${product.name}</h3>

                <p>${product.desc}</p>

                <div class="price">

                    ${money(product.price)}

                </div>

                <div class="product-bottom">

                    ${stepper(
                        product.id,
                        picks[product.id],
                        "pick"
                    )}

                    <button class="btn"
                            type="button"
                            data-kind="add"
                            data-id="${product.id}">

                        В корзину

                    </button>

                </div>

            </div>

        </article>

    `).join("");
}

// Изменение количества

function qty(id, delta) {

    const quantity = Math.max(
        0,
        Math.min(99, (cart[id] || 0) + delta)
    );

    if (quantity === 0) {

        delete cart[id];

    } else {

        cart[id] = quantity;

    }

    renderCart();
}

// ========================================
// ОТОБРАЖЕНИЕ КОРЗИНЫ
// ========================================

function renderCart() {

    try {

        localStorage.setItem(
            "verde-cart",
            JSON.stringify(cart)
        );

    } catch {
        // Работаем без сохранения, если хранилище недоступно.
    }

    $("#count").textContent = Object.values(cart)
        .reduce((sum, quantity) => sum + quantity, 0);

    $("#total").textContent = money(total());

    $("#cartItems").innerHTML = menu

        .filter(product => cart[product.id])

        .map(product => `

            <div class="cart-line">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <small>
                        ${money(product.price)} / шт.
                    </small>

                </div>

                ${stepper(
                    product.id,
                    cart[product.id],
                    "cart"
                )}

                <strong>

                    ${money(
                        product.price * cart[product.id]
                    )}

                </strong>

            </div>

        `).join("") || `

            <p class="empty">

                Корзина пока пуста.
                Выберите напитки в меню.

            </p>

        `;
}

// ========================================
// ОБРАБОТЧИКИ КНОПОК
// ========================================

document.addEventListener("click", event => {

    const button = event.target.closest(
        "button[data-kind]"
    );

    if (!button || busy) return;

    const id = button.dataset.id;
    const delta = Number(button.dataset.delta);
    const kind = button.dataset.kind;

    if (!menu.some(product => product.id === id)) {
        return;
    }

    if (kind === "pick") {

        picks[id] = Math.max(
            1,
            Math.min(99, picks[id] + delta)
        );

        button.parentElement.querySelector("span")
            .textContent = picks[id];

    } else if (kind === "cart") {

        qty(id, delta);

    } else if (kind === "add") {

        qty(id, picks[id]);

        const product = menu.find(
            item => item.id === id
        );

        toast("✓ Добавлено: " + product.name);
    }
});

// ========================================
// ОТКРЫТИЕ И ЗАКРЫТИЕ КОРЗИНЫ
// ========================================

$("#openCart").addEventListener("click", () => {

    $("#cart").showModal();

    document.body.style.overflow = "hidden";
});

$("#closeCart").addEventListener("click", () => {

    $("#cart").close();

});

$("#cart").addEventListener("close", () => {

    document.body.style.overflow = "";

});

$("#cart").addEventListener("click", event => {

    if (event.target === $("#cart")) {

        $("#cart").close();

    }

});

// ========================================
// FAQ — ЧАСТЫЕ ВОПРОСЫ
// ========================================

document.querySelectorAll(".faq details")
    .forEach(detail => {

        detail.addEventListener("toggle", () => {

            if (!detail.open) return;

            document.querySelectorAll(".faq details")
                .forEach(other => {

                    if (other !== detail) {

                        other.open = false;

                    }

                });

        });

    });

// ========================================
// СТАТУС ОТПРАВКИ
// ========================================

function status(message, error = false) {

    $("#status").textContent = message;

    $("#status").classList.toggle("error", error);

}

// ========================================
// AJAX ЗАПРОС ДЛЯ EMAIL
// ========================================

async function post(url, data) {

    const controller = new AbortController();

    const timeout = setTimeout(() => {

        controller.abort();

    }, 20000);

    try {

        const response = await fetch(url, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Accept": "application/json"

            },

            body: JSON.stringify(data),

            signal: controller.signal

        });

        let result;

        try {

            result = await response.json();

        } catch {

            throw new Error(
                "Сервис вернул неожиданный ответ."
            );

        }

        if (!response.ok) {

            throw new Error(

                result.message ||

                "Ошибка сервиса: " + response.status

            );

        }

        return result;

    } finally {

        clearTimeout(timeout);

    }
}

// ========================================
// ОФОРМЛЕНИЕ ЗАКАЗА
// ========================================

$("#checkout").addEventListener("submit", async event => {

    event.preventDefault();

    if (busy) return;

    const form = event.currentTarget;

    const mode = event.submitter?.value || "email";

    // Проверяем корзину

    if (!total()) {

        status(
            "Добавьте хотя бы один напиток.",
            true
        );

        return;
    }

    // Получаем данные клиента

    const data = new FormData(form);

    const customer = String(
        data.get("customer") || ""
    ).trim();

    const contact = String(
        data.get("contact") || ""
    ).trim();

    const comment = String(
        data.get("comment") || ""
    ).trim();

    if (!customer || !contact) {

        status(
            "Укажите имя и контакт.",
            true
        );

        return;
    }

    if (!data.get("consent")) {

        status(
            "Подтвердите согласие.",
            true
        );

        return;
    }

    if (data.get("_honey")) {
        return;
    }

    // Формируем список заказанных напитков

    const lines = menu

        .filter(product => cart[product.id])

        .map((product, index) => {

            return (

                `${index + 1}. ${product.name} ` +

                `(${product.volume})\n` +

                `   Количество: ${cart[product.id]} шт.\n` +

                `   Стоимость: ` +

                money(product.price * cart[product.id])

            );

        })

        .join("\n\n");

    const orderId = Date.now()
        .toString(36)
        .toUpperCase();

    const orderTotal = total();

    const orderDate = new Date().toLocaleString(
        "ru-RU",
        {
            timeZone: "Asia/Tashkent"
        }
    );

    // ====================================
    // ГОТОВОЕ СООБЩЕНИЕ ДЛЯ TELEGRAM
    // ====================================

    const message = [

        "☕ VERDE — COFFEE STUDIO",

        "",

        "Здравствуйте! Хочу оформить заказ.",

        "",

        `📋 Заказ №${orderId}`,

        "",

        "🛒 МОЙ ЗАКАЗ:",

        "",

        lines,

        "",

        "━━━━━━━━━━━━━━━━━━",

        `💰 ИТОГО: ${money(orderTotal)}`,

        "━━━━━━━━━━━━━━━━━━",

        "",

        `👤 Имя: ${customer}`,

        `📱 Контакт: ${contact}`,

        `📍 Адрес / комментарий: ${comment || "Не указан"}`,

        `🕐 Дата: ${orderDate}`,

        "",

        "Пожалуйста, подтвердите мой заказ. Спасибо! ☕"

    ].join("\n");

    // ====================================
    // TELEGRAM БЕЗ БОТА И ТОКЕНА
    // ====================================

    if (mode === "direct" || mode === "bot") {

        const telegramUrl =

            `https://t.me/${TELEGRAM_USERNAME}?text=` +

            encodeURIComponent(message);

        status(

            "Открываем Telegram. " +

            "Нажмите «Отправить» в переписке."

        );

        window.location.href = telegramUrl;

        return;
    }

    // Проверяем способ отправки

    if (mode !== "email") {

        status(
            "Неизвестный способ отправки.",
            true
        );

        return;
    }

    // ====================================
    // ОТПРАВКА НА GMAIL
    // ====================================

    busy = true;

    document.querySelectorAll(

        "#checkout button, #cartItems button"

    ).forEach(button => {

        button.disabled = true;

    });

    status("Отправляем заказ на Email…");

    try {

        const result = await post(

            EMAIL_ENDPOINT,

            {

                _subject: "☕ VERDE — заказ №" + orderId,

                _template: "table",

                _captcha: "false",

                _honey: "",

                "Номер заказа": orderId,

                "Имя клиента": customer,

                "Контакт": contact,

                "Адрес": comment || "Не указан",

                "Заказ": lines,

                "Итого": money(orderTotal),

                "Дата": orderDate,

                "Сообщение": message

            }

        );

        if (

            /activat|confirm/i.test(

                String(result.message || "")

            )

        ) {

            status(

                "Необходимо активировать почту FormSubmit. " +

                "Проверьте Gmail. Корзина сохранена.",

                true

            );

            return;
        }

        if (

            result.success !== true &&

            result.success !== "true"

        ) {

            throw new Error(

                result.message ||

                "Сервис не подтвердил приём заказа."

            );

        }

        // Очищаем корзину после успешного ответа

        cart = {};

        renderCart();

        form.reset();

        status(

            "✓ Заказ принят! " +

            "Ожидайте подтверждения менеджера."

        );

        toast("✓ Заказ принят!");

    } catch (error) {

        const errorMessage =

            error.name === "AbortError"

            ? "Время ожидания ответа истекло."

            : error.message;

        status(

            "Не удалось подтвердить отправку: " +

            errorMessage +

            " Уточните получение заказа у менеджера.",

            true

        );

    } finally {

        busy = false;

        document.querySelectorAll(

            "#checkout button, #cartItems button"

        ).forEach(button => {

            button.disabled = false;

        });

    }

});

// ========================================
// PARALLAX — ДВИЖЕНИЕ МЫШИ
// ========================================

if (

    matchMedia(

        "(pointer: fine) and " +

        "(prefers-reduced-motion: no-preference)"

    ).matches

) {

    $(".hero").addEventListener("pointermove", event => {

        const rect = event.currentTarget

            .getBoundingClientRect();

        const x =

            (event.clientX - rect.left - rect.width / 2)

            / 35;

        const y =

            (event.clientY - rect.top - rect.height / 2)

            / 35;

        event.currentTarget.style.setProperty(

            "--mx",

            x + "px"

        );

        event.currentTarget.style.setProperty(

            "--my",

            y + "px"

        );

    });

}

// ========================================
// ЗАПУСК САЙТА
// ========================================

$("#year").textContent = new Date().getFullYear();

floatingBeans();

renderMenu();

renderCart();
