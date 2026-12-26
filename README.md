# BISON Financial Solutions — Web App prototype

نمونه تعاملی فارسی، RTL و Mobile First. طراحی اختصاصی سوپراپ معاملاتی بایسون با داده‌های ساختگی.

## اجرای محلی

بدون نیاز به npm، نصب پکیج، API یا بک‌اند. از ریشه پوشه پروژه:

```bash
python3 -m http.server 8000
```

سپس در مرورگر به http://localhost:8000 بروید.

روی Windows می‌توانید از `py -m http.server 8000` استفاده کنید.

## فونت Peyda

فایل‌های وب‌فونت دارای مجوز خود را به پوشه `assets/fonts/` اضافه کنید:
- `Peyda-Regular.woff2`
- `Peyda-Bold.woff2`

فایل‌های WOFF با نام‌های متناظر نیز پشتیبانی می‌شوند. اگر فونت فراهم نباشد، رابط از فونت جایگزین استفاده می‌کند. فایل باینری فونت در این پکیج وجود ندارد. انتشار عمومی فایل فونت باید با مجوز شما سازگار باشد.

## Push به GitHub

۱. یک repository خالی به نام دلخواه، مثلاً `bison-webapp` بسازید (بدون README اولیه).
۲. از Terminal در ریشه پروژه، دستورات زیر را اجرا کنید. نام کاربری و نام repository را جایگزین کنید.

```bash
git init
git add .
git commit -m "Initial BISON web app prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bison-webapp.git
git push -u origin main
```

۳. در GitHub به Settings > Pages بروید.
۴. Source را روی Deploy from a branch قرار دهید، شاخه main و پوشه /(root) را انتخاب کنید و Save را بزنید.
۵. پس از تکمیل انتشار، URL نمایش داده‌شده در Settings > Pages را باز کنید.

راهنمای رسمی: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

**هشدار:** GitHub Pages معمولاً سایت را عمومی می‌کند؛ اطلاعات خصوصی، کلید API و داده واقعی معاملات را در repo یا وب‌اپ قرار ندهید. امکان انتشار private بر اساس پلن و تنظیمات سازمان متفاوت است.

## ساختار

- index.html — پوسته وب‌اپ
- style.css — استایل برند و طراحی واکنش‌گرا
- app.js — پنج صفحه، کنترل‌ها، داده‌های نمایشی و ذخیره‌سازی محلی
- assets/logo.png — لوگوی اصلی از برندبوک
- assets/fonts/fonts.css — تعریف Peyda
- .nojekyll — انتشار مستقیم فایل‌های static

## تست پیشنهادی

- ترتیب Navbar چپ به راست: پروفایل، سیگنال، خانه، لایو، دارایی.
- صفحه خانه: ۸ تایل، همه خدمات، فیلتر بازار، علاقه‌مندی‌ها و جستجو.
- سیگنال: تغییر بین فارکس/کریپتو، فیلتر وضعیت، جزئیات، ماشین‌حساب حجم، استیتمنت.
- دارایی: افزودن، ویرایش، حذف، جمع ارزش دارایی.
- لایو: ورود به جلسه نمایشی، ثبت پیام محلی.
- پروفایل: Trading DNA، تغییر سطح نمایش، فعال‌سازی یا لغو اشتراک آزمایشی، تنظیم اعلان‌ها.
- بعد از Refresh، اطلاعات محلی مانند دارایی، اشتراک و علاقه‌مندی حفظ شود.

همه قیمت‌ها و سیگنال‌ها فرضی هستند. هیچ اتصال واقعی به بازار، بروکر، صرافی، پرداخت، پیام‌رسان یا پخش زنده وجود ندارد؛ اطلاعات محلی در مرورگر ذخیره می‌شود.
