# 🎭 FakeUpdateRecorder — README (English / فارسی)

---

## Badges

[![Language](https://img.shields.io/badge/Language-Python-blue)](https://python.org)
[![Platform](https://img.shields.io/badge/Platform-Windows-lightgrey)](https://microsoft.com/windows)
[![License](https://img.shields.io/badge/License-GPL--3.0-orange)](LICENSE)

---

# Overview | معرفی

**English — Short description:**
A **controlled red-team / educational tool** that simulates a full-screen *Windows Update* UI while recording the webcam, screen and all microphones. The recorded media are bundled into a time-stamped ZIP on the Desktop. *Press `A` to stop.*

**فارسی — توضیح کوتاه:**
ابزاری **آموزشی / رد-تیمی** که یک رابط کاربری *آپدیت ویندوز* تمام‌صفحه را شبیه‌سازی می‌کند و به‌صورت هم‌زمان وب‌کم، صفحه‌نمایش و تمام میکروفون‌ها را ضبط می‌نماید. خروجی‌ها به‌صورت یک فایل ZIP دارای تاریخ‌زمان روی دسکتاپ ذخیره می‌شوند. *برای توقف کلید `A` را فشار دهید.*

---

## Table of Contents | فهرست مطالب

1. Features — ویژگی‌ها
2. Project Structure — ساختار پروژه
3. Requirements — پیش‌نیازها
4. Usage — نحوهٔ استفاده
5. How it works — نحوهٔ عملکرد
6. Full source code — کد کامل
7. Limitations — محدودیت‌ها
8. Security warning — هشدار امنیتی
9. Roadmap — نقشهٔ راه
10. License — مجوز

---

## 🚀 FEATURES | ویژگی‌ها

* **English:**

  * Records webcam (`webcam.avi`)
  * Records full-screen (`screen.avi`)
  * Records every microphone separately (individual `.wav` files)
  * Fake, always-on-top *Windows Update* full-screen UI
  * Graceful stop with single key (`A`)
  * Auto-ZIP results on Desktop with timestamp

* **فارسی:**

  * ضبط ویدئوی وب‌کم (`webcam.avi`)
  * ضبط کامل صفحه‌نمایش (`screen.avi`)
  * ضبط جداگانهٔ هر میکروفون (فایل‌های `.wav` جداگانه)
  * نمایش رابط کاربری جعلی آپدیت ویندوز که همیشه در بالا قرار دارد
  * توقف با یک کلید (`A`) به‌صورت کنترل‌شده
  * فشرده‌سازی خودکار نتایج روی دسکتاپ با نام شامل تاریخ و زمان

---

## 📁 PROJECT STRUCTURE | ساختار پروژه

```
FakeUpdateRecorder/
├── fake_update.py       # main script
├── README.md            # this file (bilingual)
└── requirements.txt     # dependency list
```

> **Note / توضیح:**
> All outputs are created on the Desktop; no extra folders are required.
> خروجی‌ها مستقیماً روی دسکتاپ قرار می‌گیرند؛ نیازی به پوشهٔ اضافی نیست.

---

## 📦 REQUIREMENTS | پیش‌نیازها

**Python packages / پکیج‌ها:**

|       Package | Install command             |
| ------------: | :-------------------------- |
| opencv-python | `pip install opencv-python` |
|        pillow | `pip install pillow`        |
|        pynput | `pip install pynput`        |
|   sounddevice | `pip install sounddevice`   |
|     soundfile | `pip install soundfile`     |
|         numpy | `pip install numpy`         |

**Install all at once / نصب یکجا:**

```bash
pip install -r requirements.txt
```

---

## 🕹️ USAGE | نحوهٔ استفاده

1. Clone the repository / مخزن را کلون کنید:

```bash
git clone https://github.com/YOUR_USERNAME/FakeUpdateRecorder.git
cd FakeUpdateRecorder
```

2. Install dependencies / نیازمندی‌ها را نصب کنید:

```bash
pip install -r requirements.txt
```

3. Run / اجرا:

```bash
python fake_update.py
```

4. To stop / برای توقف:
   Press the `A` key → final ZIP appears on the Desktop.
   برای توقف کلید `A` را فشار دهید؛ فایل ZIP نهایی روی دسکتاپ ساخته می‌شود.

---

## ⚙️ HOW IT WORKS | نحوهٔ عملکرد

**English — Steps:**

1. Starts four parallel threads: webcam, screen, microphones, and UI.
2. Shows a full-screen *Windows Update* window (fake UI).
3. Writes `.avi` files for webcam and screen captures.
4. Captures every microphone input into separate `.wav` files.
5. On key `A`, stops all threads and creates a time-stamped ZIP on Desktop.

**فارسی — مراحل:**

1. اجرای چهار رشتهٔ موازی: وب‌کم، صفحه‌نمایش، میکروفون‌ها و رابط کاربری.
2. نمایش پنجرهٔ تمام‌صفحهٔ آپدیت ویندوز (رابط جعلی).
3. نوشتن فایل‌های ویدیویی `.avi` برای وب‌کم و ضبط صفحه.
4. ثبت هر میکروفون در فایل صوتی `.wav` مجزا.
5. با فشردن کلید `A`، تمام رشته‌ها متوقف و یک فایل ZIP دارای تاریخ‌زمان روی دسکتاپ ساخته می‌شود.

---

## 🧾 FULL SOURCE CODE | کد کامل

**English:**
The main script file is `fake_update.py`. Include the complete source there.
(Place the full source code in `fake_update.py` — avoid pasting extremely long code into the README if you prefer to keep the repo tidy.)

**فارسی:**
فایل اصلی `fake_update.py` است. کد کامل را داخل آن قرار دهید.
(در صورت تمایل می‌توانید کد کامل را در همین فایل قرار دهید یا به‌عنوان فایلی جدا در مخزن نگهدارید.)

---

## ⚠️ LIMITATIONS | محدودیت‌ها

* **English:**

  * Windows-only (uses ImageGrab and DirectShow / CAP_DSHOW).
  * Requires physical webcam & microphone(s).
  * UI window may be bypassed by OS shortcuts (Alt+F4) unless blocked in code.
  * No encryption on saved media by default.

* **فارسی:**

  * فقط روی ویندوز اجرا می‌شود (از ImageGrab و CAP_DSHOW استفاده می‌کند).
  * نیاز به وب‌کم و میکروفون فیزیکی دارد.
  * پنجرهٔ رابط کاربری ممکن است توسط میان‌برهای سیستم‌عامل بسته شود مگر این‌که در کد مسدود شده باشد.
  * فایل‌های ذخیره‌شده به‌صورت پیش‌فرض رمزنگاری نمی‌شوند.

---

## 🔒 SECURITY WARNING | هشدار امنیتی

**English:**
LEGAL & ETHICAL USE ONLY.
Running this software on any system without explicit written consent from the owner is illegal and unethical. Provided strictly for educational / red-team training inside controlled environments.

**فارسی:**
فقط استفادهٔ قانونی و اخلاقی.
اجرای این نرم‌افزار روی هر سیستمی بدون رضایت کتبی صاحب آن غیرقانونی و غیراخلاقی است. این پروژه صرفاً برای آموزش و تمرین رد-تیمی در محیط‌های کنترل‌شده ارائه شده است.

---

## 🗺️ ROADMAP | نقشهٔ راه

* [ ] AES-256 encryption for saved media
* [ ] Cross-platform support (Linux, macOS)
* [ ] Hidden/stealth mode (no UI)
* [ ] Remote exfiltration option (HTTPS)
* [ ] GUI config builder (Tkinter → Qt)

---

## 📄 LICENSE | مجوز

GPL-3.0 © 2024 FakeUpdateRecorder
You may copy, modify and distribute the code under the terms of the GPL-3.0 license and must credit the original source.

---

## Responsible Use / استفادهٔ مسئولانه

Please operate this repository only within lawful, ethical, and consented environments.
لطفاً این پروژه را تنها در محیط‌های قانونی، اخلاقی و با رضایت صریح اجرا کنید.

---

*Generated README — bilingual, structured, and ready for the repository by Mahdi Zebardast Barzin.*

