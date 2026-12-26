
import asyncio
import json
import logging
import os

from aiogram import Bot, Dispatcher, F
from aiogram.filters import CommandStart
from aiogram.types import (
    KeyboardButton,
    Message,
    ReplyKeyboardMarkup,
    WebAppInfo,
)
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)

BOT_TOKEN = os.getenv("BOT_TOKEN")
WEBAPP_URL = os.getenv("WEBAPP_URL")
ADMIN_ID = os.getenv("ADMIN_ID")

if not BOT_TOKEN or not WEBAPP_URL or not ADMIN_ID:
    raise RuntimeError("Заполни BOT_TOKEN, WEBAPP_URL и ADMIN_ID в .env")

ADMIN_ID = int(ADMIN_ID)

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()


def build_webapp_keyboard() -> ReplyKeyboardMarkup:
    return ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="Открыть PaFosaNeBudet",
                    web_app=WebAppInfo(url=WEBAPP_URL),
                )
            ]
        ],
        resize_keyboard=True,
    )


@dp.message(CommandStart())
async def cmd_start(message: Message) -> None:
    await message.answer(
        "Выбирай категорию и вкус внутри Mini App:",
        reply_markup=build_webapp_keyboard(),
    )


@dp.message(F.web_app_data)
async def handle_web_app_data(message: Message) -> None:
    raw = message.web_app_data.data

    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        logging.warning("Невалидный JSON из Mini App: %s", raw)
        await message.answer(
            "Ошибка чтения заказа. Попробуй оформить ещё раз."
        )
        return

    user = message.from_user

    username = f"@{user.username}" if user and user.username else "без username"
    full_name = user.full_name if user else "Клиент"
    user_id = user.id if user else 0

    category = str(data.get("category", "—"))[:100]
    flavor = str(data.get("flavor", "—"))[:100]
    delivery_text = str(data.get("delivery_text", "—"))[:200]
    comment = str(data.get("comment", "Без комментария"))[:300]

    try:
        extra_price = int(data.get("extra_price", 0) or 0)
    except (ValueError, TypeError):
        extra_price = 0

    extra = f"+{extra_price} ₽" if extra_price > 0 else "0 ₽ (бесплатно)"

    admin_text = (
        "🆕 Новый заказ PaFosaNeBudet\n\n"
        f"Категория: {category}\n"
        f"Вкус: {flavor}\n"
        f"Получение: {delivery_text}\n"
        f"Доплата: {extra}\n\n"
        f"💬 Комментарий:\n{comment}\n\n"
        f"Клиент: {full_name} ({username})\n"
        f"ID: {user_id}"
    )

    try:
        await bot.send_message(
            chat_id=ADMIN_ID,
            text=admin_text
        )
    except Exception:
        logging.exception("Не удалось отправить заказ администратору")
        await message.answer(
            "Не удалось передать заказ. Попробуй ещё раз."
        )
        return

    await message.answer(
        "✅ Заказ отправлен! Ожидайте, с вами скоро свяжутся.",
        reply_markup=build_webapp_keyboard(),
    )


async def main() -> None:
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
