<p align="center"><img src="assets/cover.svg" alt="GRID — A quieter kind of challenge" width="100%"></p>
<h1 align="center">GRID — Sudoku Studio</h1>
<p align="center"><strong>A focused Sudoku experience for the curious mind.</strong></p>
<p align="center"><img src="https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?logo=javascript&logoColor=111827" alt="Vanilla JavaScript"> <img src="https://img.shields.io/badge/Puzzles-3%20levels-10b981" alt="Three difficulty levels"> <img src="https://img.shields.io/badge/Dependencies-0-16a34a" alt="Zero dependencies"> <img src="https://img.shields.io/badge/Responsive-9%C3%979-6366f1" alt="Responsive 9 by 9"></p>

**GRID** یک تجربه‌ی سودوکو با رابط فارسی و راست‌چین است. صفحه‌ی ۹×۹، یادداشت کاندیدها، تایمر و کنترل صفحه‌کلید در یک محیط آرام و بدون حواس‌پرتی قرار گرفته‌اند.

## ✦ Game features
- سه سطح دشواری با جدول‌های پایه‌ی مستقل: آسان، متوسط و سخت.
- ۹ چینش معتبر از هر جدول با تبدیل‌های حفظ‌کننده‌ی قواعد سودوکو.
- حل‌گر بهینه‌شده با انتخاب خانه‌ی دارای کمترین گزینه.
- یادداشت کاندیدها برای ثبت گزینه‌های احتمالی هر خانه.
- تایمر بازی و شمارنده‌ی دفعات بررسی اشتباه.
- هایلایت سطر، ستون، بلوک و اعداد مشابه خانه‌ی انتخاب‌شده.
- بررسی پاسخ‌ها و تشخیص تکمیل درست جدول.
- جلوگیری از تغییر خانه‌های ثابت پازل.
- کنترل با صفحه‌کلید: اعداد ۱ تا ۹، کلیدهای جهت و Delete.
- اجرای مستقیم در مرورگر؛ بدون نصب یا وابستگی.

## ▶ Play locally
<pre><code>git clone https://github.com/moeinmehrabanstarboy/sudoku-game.git
cd sudoku-game</code></pre>
فایل <code>index.html</code> را باز کنید.

## 🎮 Controls
| Input | Action |
|---|---|
| Click a cell | Select a cell |
| 1–9 | Enter a number or a note |
| Arrow keys | Move between cells |
| Backspace / Delete | Clear selected cell |
| Notes | Toggle candidate-note mode |
| Check | Validate current entries |
| New game | Start a new transformed puzzle |

## How it works
The original clues are immutable and kept separately from player entries. A dedicated solver uses a minimum-remaining-values strategy. The puzzle transformation applies valid row, column and digit permutations, so each generated variant preserves Sudoku rules. The automated test suite checks that the supplied base puzzles and transformed variants have exactly one solution.

## Structure
<pre><code>sudoku-game/
├── index.html
├── style.css
├── app.js
├── sudoku-core.js
├── tests/sudoku.test.cjs
├── .github/workflows/quality.yml
├── assets/cover.svg
└── README.md</code></pre>

## Verification
<pre><code>node --check app.js
node --check sudoku-core.js
node --test</code></pre>

## Roadmap
- [ ] Larger library of independently authored puzzle patterns
- [ ] Hint system with explainable reasoning
- [ ] Save and resume a game across browser sessions
- [ ] Automated browser-level interaction tests

## فارسی
نسخه‌ی فعلی از سه الگوی پایه‌ی ازپیش‌تعریف‌شده استفاده می‌کند و برای هر سطح ۹ چینش معتبر می‌سازد؛ این پروژه هنوز مولد نامحدود پازل نیست. وضعیت بازی در حافظه‌ی همان صفحه نگهداری می‌شود و با بارگذاری دوباره از بین می‌رود.

<p align="center"><sub>GRID · A quieter kind of challenge</sub></p>