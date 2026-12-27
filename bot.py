
import asyncio
import hashlib
import hmac
import json
import logging
import os
import time

from urllib.parse import parse_qsl, urlsplit

from aiohttp import web
from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import (
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    KeyboardButton,
    ReplyKeyboardMarkup,
    WebAppInfo,
)
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)

BOT_TOKEN = os.getenv("BOT_TOKEN")
WEBAPP_URL = os.getenv("WEBAPP_URL")
ADMIN_ID = os.getenv("ADMIN_ID")
PORT = int(os.getenv("PORT", "8080"))

if not BOT_TOKEN or not WEBAPP_URL or not ADMIN_ID:
    raise RuntimeError("Заполни BOT_TOKEN, WEBAPP_URL и ADMIN_ID")

ADMIN_ID = int(ADMIN_ID)

WEBAPP_ORIGIN = (
    urlsplit(WEBAPP_URL).scheme
    + "://"
    + urlsplit(WEBAPP_URL).netloc
)

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()


def build_start_keyboard():
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(
                    text="📱 Открыть каталог",
                    web_app=WebAppInfo(url=WEBAPP_URL),
                )
            ]
        ]
    )


def build_reply_keyboard():
    return ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="Открыть каталог",
                    web_app=WebAppInfo(url=WEBAPP_URL),
                )
            ]
        ],
        resize_keyboard=True,
    )


@dp.message(CommandStart())
async def cmd_start(message):
    await message.answer(
        "Добро пожаловать!\n\n"
        "Выбирай категорию и вкус в нашем каталоге. "
        "Оформить заказ можно прямо здесь.",
        reply_markup=build_start_keyboard(),
    )

    await message.answer(
        "Или открой каталог кнопкой снизу 👇",
        reply_markup=build_reply_keyboard(),
    )


def validate_init_data(init_data):
    try:
        parsed = dict(parse_qsl(init_data, keep_blank_values=True))

        received_hash = parsed.pop("hash", None)

        if not received_hash:
            return None

        auth_date = int(parsed.get("auth_date", "0"))

        if time.time() - auth_date > 86400:
            return None

        data_check_string = "\n".join(
            f"{key}={value}"
            for key, value in sorted(parsed.items())
        )

        secret_key = hmac.new(
            b"WebAppData",
            BOT_TOKEN.encode(),
            hashlib.sha256,
        ).digest()

        calculated_hash = hmac.new(
            secret_key,
            data_check_string.encode(),
            hashlib.sha256,
        ).hexdigest()

        if not hmac.compare_digest(calculated_hash, received_hash):
            return None

        user_data = json.loads(parsed.get("user", "{}"))

        return user_data

    except Exception:
        logging.exception("Ошибка проверки Telegram initData")
        return None


async def handle_order(request):
    init_data = request.headers.get("X-Telegram-Init-Data", "")

    user = validate_init_data(init_data)

    if not user:
        return web.json_response(
            {"ok": False, "error": "Недействительная сессия Telegram"},
            status=401,
        )

    try:
        data = await request.json()
    except Exception:
        return web.json_response(
            {"ok": False, "error": "Некорректный JSON"},
            status=400,
        )

    category = str(data.get("category", "—"))[:100]
    flavor = str(data.get("flavor", "—"))[:100]
    delivery_text = str(data.get("delivery_text", "—"))[:200]
    comment = str(data.get("comment", "Без комментария"))[:300]

    try:
        extra_price = int(data.get("extra_price", 0) or 0)
    except (ValueError, TypeError):
        extra_price = 0

    username = (
        f"@{user['username']}"
        if user.get("username")
        else "без username"
    )

    full_name = " ".join(
        filter(None, [user.get("first_name"), user.get("last_name")])
    ) or "Клиент"

    user_id = user.get("id", 0)

    admin_text = (
        "🆕 Новый заказ PaFosaNeBudet\n\n"
        f"Категория: {category}\n"
        f"Вкус: {flavor}\n"
        f"Получение: {delivery_text}\n"
        f"Доплата: {extra_price} ₽\n\n"
        f"💬 Комментарий:\n{comment}\n\n"
        f"Клиент: {full_name} ({username})\n"
        f"ID: {user_id}"
    )

    try:
        await bot.send_message(
            chat_id=ADMIN_ID,
            text=admin_text,
        )
    except Exception:
        logging.exception("Не удалось отправить заказ администратору")
        return web.json_response(
            {"ok": False, "error": "Не удалось передать заказ"},
            status=500,
        )

    return web.json_response({"ok": True})


@web.middleware
async def cors_middleware(request, handler):
    if request.method == "OPTIONS":
        response = web.Response(status=204)
    else:
        response = await handler(request)

    response.headers["Access-Control-Allow-Origin"] = WEBAPP_ORIGIN
    response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = (
        "Content-Type, X-Telegram-Init-Data"
    )

    return response


async def main():
    app = web.Application(middlewares=[cors_middleware])

    app.router.add_post("/order", handle_order)
    app.router.add_options("/order", handle_order)

    runner = web.AppRunner(app)
    await runner.setup()

    site = web.TCPSite(runner, "0.0.0.0", PORT)
    await site.start()

    logging.info("HTTP server started on port %s", PORT)

    try:
        await dp.start_polling(bot)
    finally:
        await runner.cleanup()
        await bot.session.close()


if __name__ == "__main__":
    asyncio.run(main())
