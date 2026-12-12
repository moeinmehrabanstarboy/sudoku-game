<p align="center"><img src="assets/cover.svg" alt="GRID — A quieter kind of challenge" width="100%"></p>
<h1 align="center">GRID — Sudoku Studio</h1>
<p align="center"><strong>A focused Sudoku experience for the curious mind.</strong></p>
<p align="center"><img src="https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?logo=javascript&logoColor=111827" alt="Vanilla JavaScript"> <img src="https://img.shields.io/badge/Puzzles-3%20levels-10b981" alt="Three difficulty levels"> <img src="https://img.shields.io/badge/Dependencies-0-16a34a" alt="Zero dependencies"> <img src="https://img.shields.io/badge/Responsive-9%C3%979-6366f1" alt="Responsive 9 by 9"></p>

**GRID** یک تجربه‌ی سودوکو با رابط فارسی و راست‌چین است. صفحه‌ی ۹×۹، انتخاب خانه، ورود عدد و بررسی پاسخ‌ها در یک محیط آرام و بدون حواس‌پرتی قرار گرفته‌اند.

## ✦ Game features
- سه سطح دشواری: آسان، متوسط و سخت.
- جدول ۹×۹ با جداکننده‌ی واضح بلوک‌های ۳×۳.
- انتخاب خانه و ورود اعداد با صفحه‌کلید یا دکمه‌ها.
- جلوگیری از تغییر خانه‌های ثابت پازل.
- بررسی خانه‌های اشتباه و تشخیص تکمیل جدول.
- امکان پاک‌کردن خانه‌ی انتخاب‌شده.
- نمایش وضعیت بازی با پیام‌های دسترس‌پذیر.
- اجرای مستقیم در مرورگر؛ بدون نصب یا وابستگی.

## ▶ Play locally
<pre><code>git clone https://github.com/moeinmehrabanstarboy/sudoku-game.git
cd sudoku-game</code></pre>
فایل <code>index.html</code> را باز کنید.

## 🎮 Controls
| Input | Action |
|---|---|
| Click a cell | Select a cell |
| 1–9 | Enter a number |
| Backspace / Delete | Clear selected cell |
| Number buttons | Enter a number |
| Check | Validate current entries |
| New game | Start the selected difficulty |

## How it works
The game keeps the original puzzle separate from the player's current board. Fixed clues cannot be edited; the solver derives a solution for checking, while user entries remain local to the current browser session.

## Structure
<pre><code>sudoku-game/
├── index.html
├── style.css
├── app.js
├── assets/cover.svg
└── README.md</code></pre>

## Roadmap
- [ ] Multiple puzzle sets per difficulty
- [ ] Pencil marks / candidate notes
- [ ] Timer and best-time record
- [ ] Hints with explainable reasoning
- [ ] Automated puzzle validity tests

## فارسی
پازل‌های نسخه‌ی فعلی مجموعه‌ای کوچک و ازپیش‌تعریف‌شده هستند؛ این پروژه هنوز مولد نامحدود پازل نیست. هدف اصلی، نمایش یک بازی مرورگری سبک با منطق قابل‌فهم و رابط مناسب است.

<p align="center"><sub>GRID · A quieter kind of challenge</sub></p>