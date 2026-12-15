const additions = [
  {
    "id": "chunky",
    "name": "Chunky",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "چانکی",
      "Modrinth"
    ],
    "desc": "پیش‌ساخت منطقه‌های جهان برای کاهش مکث هنگام اکتشاف.",
    "url": "https://modrinth.com/plugin/chunky/versions",
    "usage": "پیش از شروع فصل بقا، محدودهٔ بازی را تولید کن تا سرور هنگام پرواز سریع بازیکنان مجبور به تولید هم‌زمان زمین نباشد. این کار فضای دیسک مصرف می‌کند.",
    "guide": [
      "از دنیا پشتیبان بگیر. نام دنیا، مرکز و شعاع را انتخاب کن. اول در ساعت خلوت شعاع ۵۰۰ بلوکی را امتحان کن و سپس محدوده را گسترش بده.",
      "/chunky world world → /chunky center 0 0 → /chunky radius 500 → /chunky start",
      "با /chunky progress درصد پیشرفت را ببین. اگر زمان هر تیک زیاد شد، با /chunky pause توقف کن و بعد با /chunky continue ادامه بده.",
      "به فضای کافی دیسک و مجوز مدیریت جهان نیاز داری. شعاع بر حسب بلوک است."
    ]
  },
  {
    "id": "bluemap",
    "name": "BlueMap",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "بلو مپ",
      "Modrinth"
    ],
    "desc": "نقشهٔ سه‌بعدی قابل چرخش از شهرها و زمین‌های سرور در مرورگر.",
    "url": "https://modrinth.com/plugin/bluemap/versions",
    "usage": "برای نمایش جزئیات معماری یک شهر، بازدیدکننده می‌تواند بدون ورود به بازی از بالا به خیابان‌ها نزدیک شود و نما را بچرخاند.",
    "guide": [
      "پس از ساخت تنظیمات، شرایط دریافت منابع بازی را در core.conf بررسی کن. جهان و محدودهٔ نقشه را تعیین کن و وب‌سرور داخلی را برای نمایش محلی تنظیم کن.",
      "/bluemap status",
      "نشانی و پورت وب را از گزارش اجرا بخوان. اگر زمین خالی بود، تولید چانک‌ها و پیشرفت رندر را بررسی کن. قبل از انتشار عمومی، نمایش بازیکنان را بازبینی کن.",
      "برای ذخیرهٔ کاشی‌ها دیسک آزاد و برای مشاهده مرورگر با پشتیبانی WebGL لازم است."
    ]
  },
  {
    "id": "dynmap",
    "name": "Dynmap",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "داینامپ",
      "Modrinth"
    ],
    "desc": "نمای زندهٔ جهان در وب با نشانگر مکان‌ها و موقعیت بازیکنان.",
    "url": "https://modrinth.com/plugin/dynmap/versions",
    "usage": "برای پیدا کردن مسیر بازار و اسپاون، نقشهٔ تخت بساز و مکان‌های عمومی را نشانه‌گذاری کن. نقشه با تغییر بلوک‌ها به‌روز می‌شود.",
    "guide": [
      "در configuration.txt پورت وب و در worlds.txt جهان‌های قابل نمایش را بررسی کن. رندر اولیه را در ساعت کم‌ترافیک و روی یک جهان شروع کن.",
      "/dynmap fullrender world",
      "یک بلوک در محدودهٔ نقشه تغییر بده و بعد از پردازش، نقشه را دوباره ببین. هنگام فشار زیاد از /dynmap pause all و سپس /dynmap pause none استفاده کن.",
      "نام world را با نام جهان عوض کن. برای حفظ حریم خصوصی، نمایش مکان بازیکنان را پیش از انتشار تنظیم کن."
    ]
  },
  {
    "id": "simple-voice-chat",
    "name": "Simple Voice Chat",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "ویس چت",
      "Modrinth"
    ],
    "desc": "گفت‌وگوی صوتی نزدیک‌محور و گروهی برای بازیکنان.",
    "url": "https://modrinth.com/plugin/simple-voice-chat/versions",
    "usage": "در شهر رول‌پلی، صدا با دور شدن ضعیف می‌شود. اعضای یک تیم هم می‌توانند با ساخت گروه، از راه دور با یکدیگر حرف بزنند.",
    "guide": [
      "نسخهٔ پلاگین را روی سرور و مود سازگار را روی کلاینت‌ها نصب کن. در voicechat-server.properties پورت صوت را با پورت UDP تخصیص‌یافته در پنل میزبان هماهنگ کن.",
      "کلید V برای تنظیمات و G برای گروه‌ها در حالت پیش‌فرض",
      "با دو نفر نزدیک و دور هم صحبت کنید. اگر آیکون قطع اتصال ماند، پورت UDP را بررسی کن. اگر اتصال برقرار است، دستگاه ورودی و کلید مکالمه را چک کن.",
      "برای صحبت و شنیدن، هر بازیکن به مود کلاینت نیاز دارد. پورت پیش‌فرض صدا ۲۴۴۵۴ است."
    ]
  },
  {
    "id": "grimac",
    "name": "Grim Anticheat",
    "cat": "security",
    "label": "امنیت",
    "tags": [
      "گریم",
      "Modrinth"
    ],
    "desc": "بررسی رفتار حرکتی بازیکنان و ارسال هشدار به مدیران.",
    "url": "https://modrinth.com/plugin/grimac/versions",
    "usage": "در مسابقه‌های پارکور، حرکت مشکوک را با شرایط فیزیکی بازی مقایسه کن. هشدارها برای بازبینی مدیر مفیدند و باید همراه با وضعیت اتصال بازیکن تفسیر شوند.",
    "guide": [
      "نسخهٔ سازگار را نصب کن. دسترسی هشدار را فقط به ناظران بده و ابتدا تنظیمات مجازات را در محیط تست بررسی کن.",
      "/grim alerts",
      "با یک بازیکن عادی روی یخ و پله حرکت کن. اگر هشدار تکراری دیدی، نسخهٔ کلاینت، پینگ و پلاگین‌های تغییر حرکت را همراه گزارش ثبت کن.",
      "قبل از اعمال مجازات خودکار، سازگاری پروکسی و ابزارهای ترجمهٔ نسخه را در راهنمای Grim بررسی کن."
    ]
  },
  {
    "id": "inventoryrollbackplus",
    "name": "InventoryRollbackPlus",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "بازیابی اینونتوری",
      "Modrinth"
    ],
    "desc": "ثبت و بازگردانی موجودی بازیکن از نسخه‌های ذخیره‌شده.",
    "url": "https://modrinth.com/plugin/inventoryrollbackplus/versions",
    "usage": "وقتی بازیکنی پس از اختلال سرور وسایلش را از دست می‌دهد، مدیر می‌تواند موجودی زمان مرگ یا خروج را بررسی کند و اقلام لازم را برگرداند.",
    "guide": [
      "در تنظیمات، رویدادهای ذخیره و تعداد سوابق را مشخص کن. مجوز بازگردانی را محدود کن. با یک حساب آزمایشی آیتمی بردار و از سرور خارج شو.",
      "/irp restore PlayerName",
      "رکورد خروج را با نام، تاریخ و آیتم آزمایشی تطبیق بده. پیش از بازگردانی، موجودی فعلی و صندوق‌های مرگ را بررسی کن تا آیتم تکراری ایجاد نشود.",
      "از داده‌های پلاگین هم پشتیبان بگیر. بازیابی فقط برای رکوردهای ذخیره‌شده ممکن است."
    ]
  },
  {
    "id": "multiverse-core",
    "name": "Multiverse-Core",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "مولتی ورس",
      "Modrinth"
    ],
    "desc": "ساخت و مدیریت چند جهان با قوانین مستقل روی یک سرور.",
    "url": "https://modrinth.com/plugin/multiverse-core/versions",
    "usage": "لابی خلاق و دنیای بقا را از هم جدا کن و برای هر دنیا اسپاون، نوع بازی و محدودیت ورود متفاوت بگذار.",
    "guide": [
      "فهرست جهان‌ها را ببین. برای دنیای جدید نام یکتا انتخاب کن. اگر پوشه از قبل وجود دارد، از مسیر وارد کردن جهان در مستندات استفاده کن.",
      "/mv list → /mv create survival normal → /mvtp survival",
      "با یک حساب معمولی رفت‌وبرگشت را امتحان کن. اگر آیتم‌ها همراه بازیکن منتقل شدند، برای جداسازی موجودی Multiverse-Inventories را تنظیم کن.",
      "هسته مدیریت جهان را انجام می‌دهد. برای ساخت دروازهٔ قابل عبور می‌توان Multiverse-Portals افزود."
    ]
  },
  {
    "id": "skinsrestorer",
    "name": "SkinsRestorer",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "اسکین رستورر",
      "Modrinth"
    ],
    "desc": "انتخاب و بازیابی ظاهر بازیکن با نام یا منوی اسکین.",
    "url": "https://modrinth.com/plugin/skinsrestorer/versions",
    "usage": "در سرور نقش‌آفرینی، بازیکن می‌تواند برای نقش تازه‌اش ظاهر متفاوت انتخاب کند و بعد به ظاهر قبلی برگردد.",
    "guide": [
      "طبق راهنمای معماری سرور، محل نصب روی پروکسی یا سرور مستقل را انتخاب کن. مجوز تغییر ظاهر شخصی را بده و زمان انتظار بین درخواست‌ها را تعیین کن.",
      "/skin set Steve → /skin clear",
      "از بازیکن دوم بخواه تغییر را بررسی کند. اگر تصویر عوض نشد، محدودیت درخواست سرویس اسکین و تنظیمات هماهنگی پروکسی را ببین.",
      "برای دریافت ظاهر جدید ارتباط با سرویس‌های اسکین لازم است. تغییر ظاهر، هویت حساب را تغییر نمی‌دهد."
    ]
  },
  {
    "id": "plan",
    "name": "Plan",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "پلن",
      "Modrinth"
    ],
    "desc": "داشبورد وب برای تحلیل زمان بازی، بازگشت کاربران و ساعت‌های شلوغ.",
    "url": "https://modrinth.com/plugin/plan/versions",
    "usage": "برای تعیین زمان مسابقه، تعداد کاربران هم‌زمان را در چند روز مقایسه کن. با نگاه به جلسات بازی می‌توان میزان بازگشت بازیکنان جدید را هم سنجید.",
    "guide": [
      "روش ذخیره‌سازی و نشانی پنل وب را تعیین کن. برای شبکهٔ چندسروری، تنظیمات پایگاه دادهٔ مشترک را مطابق راهنما انجام بده. دسترسی گزارش‌ها را محدود کن.",
      "/plan server",
      "با حساب آزمایشی چند دقیقه بازی کن و بعد از خروج، ثبت جلسه را بررسی کن. اگر زمان نمودار متفاوت است، منطقهٔ زمانی پنل و سیستم را تطبیق بده.",
      "مرورگر و فضای نگهداری آمار لازم است. پیش از انتشار، احراز هویت پنل و سطح دسترسی اطلاعات بازیکنان را تنظیم کن."
    ]
  },
  {
    "id": "fastasyncworldedit",
    "name": "FastAsyncWorldEdit",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "FAWE",
      "Modrinth"
    ],
    "desc": "ویرایش گروهی بلوک‌ها با صف پردازش برای ساخت‌های بزرگ.",
    "url": "https://modrinth.com/plugin/fastasyncworldedit/versions",
    "usage": "برای یک پارک بزرگ، محدوده را انتخاب کن و فقط خاک را به چمن تبدیل کن. صف ویرایش تغییرات را مرحله‌ای پردازش می‌کند، ولی عملیات بزرگ همچنان هزینه دارد.",
    "guide": [
      "در سرور آزمایشی نسخهٔ متناسب با پلتفرم را جایگزین WorldEdit کن. سقف تغییر بلوک و تاریخچه را برای گروه سازندگان تنظیم کن. با تبر انتخاب دو گوشه را مشخص کن.",
      "//wand → //count dirt → //replace dirt grass_block",
      "تعداد اولیه را با نتیجه تطبیق بده. بازگشت تغییر را با //undo در همان جلسه امتحان کن. پیش از عملیات بزرگ یک نسخهٔ پشتیبان مستقل داشته باش.",
      "FAWE را کنار فایل مستقل WorldEdit نصب نکن. سازگاری افزونه‌های وابسته را با نسخهٔ انتخابی بررسی کن."
    ]
  },
  {
    "id": "viabackwards",
    "name": "ViaBackwards",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "ویا بک واردز",
      "Modrinth"
    ],
    "desc": "ورود کلاینت‌های قدیمی‌تر جاوا به سرورهای جدیدتر در محدودهٔ سازگار.",
    "url": "https://modrinth.com/plugin/viabackwards/versions",
    "usage": "اگر گروهی هنوز نسخهٔ قبلی را دارد، ترجمهٔ پروتکل اجازه می‌دهد کنار دیگران بازی کنند. بلوک‌های تازه ممکن است در کلاینت قدیمی با ظاهر جایگزین دیده شوند.",
    "guide": [
      "ابتدا ViaVersion را نصب کن. نسخهٔ هماهنگ ViaBackwards را در همان لایهٔ شبکه قرار بده. سرور را کامل راه‌اندازی مجدد کن و جدول پشتیبانی نسخه‌ها را ببین.",
      "/viaversion list",
      "از دو نسخهٔ متفاوت وارد شو و صندوق، چت و جابه‌جایی آیتم را امتحان کن. اگر ورود رد شد، حداقل نسخهٔ پشتیبانی‌شده و فهرست نسخه‌های مسدود را بررسی کن.",
      "به ViaVersion نیاز دارد. برای کلاینت Bedrock باید راهکار جداگانه‌ای مثل Geyser داشته باشی."
    ]
  },
  {
    "id": "axgraves",
    "name": "AxGraves",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "قبر بازیکن",
      "Modrinth"
    ],
    "desc": "نگهداری وسایل بازیکن در محل مرگ برای بازیابی بعدی.",
    "url": "https://modrinth.com/plugin/axgraves/versions",
    "usage": "در سرور بقا، بازیکن فرصت دارد به محل مرگ برگردد و وسایلش را قبل از انقضای قبر پس بگیرد. قوانین دسترسی تعیین می‌کنند چه کسی بتواند آن‌ها را بردارد.",
    "guide": [
      "جهان‌های مجاز، مدت ماندگاری و محافظت مالک را تنظیم کن. در دنیای آزمایشی با چند آیتم ارزان و بدون نگهداری خودکار موجودی آزمایش کن.",
      "/gamerule keepInventory برای مشاهدهٔ قانون فعلی دنیا",
      "بررسی کن شخص دیگری قبل از پایان محافظت به آیتم‌ها دسترسی نداشته باشد. اگر قبری ساخته نشد، محدودیت دنیا و پلاگین‌های مدیریت مرگ را بررسی کن.",
      "در هر جهان فقط یک ابزار را مسئول جابه‌جایی آیتم‌های مرگ کن. تنظیمات انقضا را به بازیکنان اطلاع بده."
    ]
  },
  {
    "id": "axtrade",
    "name": "AxTrade",
    "cat": "economy",
    "label": "اقتصاد",
    "tags": [
      "ترید",
      "Modrinth"
    ],
    "desc": "مبادلهٔ مستقیم آیتم و ارز با تأیید دو طرف معامله.",
    "url": "https://modrinth.com/plugin/axtrade/versions",
    "usage": "دو بازیکن می‌توانند پیشنهادهای همدیگر را در یک منو ببینند و بعد از بررسی مقدار و نوع آیتم، معامله را نهایی کنند.",
    "guide": [
      "ابتدا مبادلهٔ آیتم را فعال کن. محدودیت فاصله و دنیا را مشخص کن و سپس فقط ارزهایی را فعال کن که به سرویس موجودی سرور وصل شده‌اند.",
      "/trade PlayerName",
      "یک بار پس از گذاشتن آیتم، معامله را لغو کن و برگشت موجودی را ببین. بار دوم دو طرف تأیید کنند و موجودی نهایی را مقایسه کن.",
      "برای مبادلهٔ پول باید ارائه‌دهندهٔ ارز پشتیبانی‌شده نصب و فعال باشد. دسترسی تجارت را با حساب معمولی امتحان کن."
    ]
  },
  {
    "id": "skript",
    "name": "Skript",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "اسکریپت",
      "Modrinth"
    ],
    "desc": "ساخت رویداد و دستور سفارشی با فایل‌های متنی sk.",
    "url": "https://modrinth.com/plugin/skript/versions",
    "usage": "برای اولین ورود بازیکنان، پیام راهنما بفرست یا رفتار یک رویداد را بدون ساخت فایل جاوا تغییر بده.",
    "guide": [
      "در plugins/Skript/scripts فایل welcome.sk بساز. در خط اول on join: بنویس و در خط دوم با چهار فاصله تورفتگی دستور send \"Welcome!\" to player را قرار بده. فایل را با UTF-8 ذخیره کن.",
      "/sk reload welcome",
      "دوباره وارد شو تا پیام را ببینی. اگر بارگذاری خطا داد، شمارهٔ خط، تورفتگی و تفاوت کوتیشن انگلیسی با فارسی را بررسی کن.",
      "نسخه‌های جدید به Paper سازگار نیاز دارند. برای این نمونه افزونهٔ جانبی لازم نیست. فقط اسکریپت‌های بازبینی‌شده را اجرا کن."
    ]
  },
  {
    "id": "griefprevention",
    "name": "GriefPrevention",
    "cat": "security",
    "label": "امنیت",
    "tags": [
      "کلیم زمین",
      "Modrinth"
    ],
    "desc": "محافظت از خانه‌ها و صندوق‌ها با تعیین محدوده توسط بازیکن.",
    "url": "https://modrinth.com/plugin/griefprevention/versions",
    "usage": "در دنیای بقا، صاحب زمین می‌تواند اجازهٔ استفاده از صندوق یا ساخت‌وساز را جداگانه به دوستانش بدهد و مجوز را پس بگیرد.",
    "guide": [
      "در تنظیمات، جهان بقا و سهم اولیهٔ بلوک‌های حفاظت را مشخص کن. با بیل طلایی دو گوشهٔ روبه‌روی زمین را با کلیک راست انتخاب کن.",
      "/claimslist → /containertrust PlayerName → /untrust PlayerName",
      "از یک دوست بخواه قبل و بعد از اعطای مجوز یک صندوق را باز کند. اگر محدوده ثبت نشد، اندازهٔ زمین، هم‌پوشانی و سهم باقی‌مانده را ببین.",
      "برای آزمون از حساب بدون مجوز مدیریتی استفاده کن. دستور مجوز را داخل همان زمین اجرا کن."
    ]
  },
  {
    "id": "minimotd",
    "name": "MiniMOTD",
    "cat": "management",
    "label": "مدیریت سرور",
    "tags": [
      "مینی موتد",
      "Modrinth"
    ],
    "desc": "شخصی‌سازی پیام، رنگ و آیکون فهرست سرورها پیش از ورود.",
    "url": "https://modrinth.com/plugin/minimotd/versions",
    "usage": "برای معرفی فصل جدید، عنوان را در خط اول و زمان مسابقه را در خط دوم نمایش بده. با چند پیام می‌توان نمایش متنوعی در فهرست سرورها داشت.",
    "guide": [
      "نسخهٔ مخصوص لایه‌ای را نصب کن که پاسخ فهرست را می‌دهد. در main.conf متن‌های line1 و line2 را ویرایش کن و برای آیکون یک PNG با ابعاد ۶۴ در ۶۴ قرار بده.",
      "/minimotd reload",
      "فهرست Multiplayer را چند بار تازه کن. اگر پیام قبلی ماند، تنظیمات پاسخ پروکسی و تداخل با پلاگین دیگری که MOTD را تغییر می‌دهد بررسی کن.",
      "متن با قالب MiniMessage نوشته می‌شود. در شبکهٔ پروکسی، تغییر سرور پشت پروکسی ممکن است به کاربر نمایش داده نشود."
    ]
  },
  {
    "id": "huskhomes",
    "name": "HuskHomes",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "هاسک هومز",
      "Modrinth"
    ],
    "desc": "ذخیرهٔ خانه‌های شخصی، مقصد عمومی و درخواست تلپورت.",
    "url": "https://modrinth.com/plugin/huskhomes/versions",
    "usage": "بازیکن می‌تواند معدن و خانه را جدا ذخیره کند و برای رفتن پیش دوستش درخواست بفرستد. مدیر هم می‌تواند یک مقصد عمومی برای بازار بسازد.",
    "guide": [
      "برای هر گروه سقف خانه، زمان انتظار و تأخیر انتقال را مشخص کن. ابتدا در یک جهان یک خانهٔ آزمایشی بساز و چند بلوک از آن فاصله بگیر.",
      "/sethome base → /home base و برای دوست /tpa PlayerName",
      "دوستت با /tpaccept درخواست را بپذیرد. اگر فرمان به پلاگین دیگری رسید، دستور دارای پیشوند /huskhomes:home base را امتحان کن.",
      "برای شبکهٔ چندسروری، ذخیره‌سازی مشترک و پیام‌رسانی بین سرورها را طبق راهنمای همان نسخه تنظیم کن."
    ]
  },
  {
    "id": "quickshop-hikari",
    "name": "QuickShop-Hikari",
    "cat": "economy",
    "label": "اقتصاد",
    "tags": [
      "کوییک شاپ",
      "Modrinth"
    ],
    "desc": "فروشگاه صندوقی بازیکنان با موجودی فیزیکی و قیمت مشخص.",
    "url": "https://modrinth.com/plugin/quickshop-hikari/versions",
    "usage": "در بازار بقا، بازیکن با گذاشتن کالا داخل صندوق فروشنده می‌شود. خریدار موجودی و قیمت را می‌بیند و خرید از همان صندوق کم می‌شود.",
    "guide": [
      "یک سیستم پولی سازگار را وصل کن. صندوق بگذار، با آیتم موردنظر به صندوق ضربه بزن و قیمت را در چت وارد کن. کالا را داخل صندوق بگذار.",
      "/qs help",
      "با حساب دوم یک واحد بخر. کاهش موجودی، هزینهٔ خریدار و درآمد فروشنده پس از مالیات را ببین. اگر ساخت رد شد، مجوز زمین و سقف فروشگاه‌ها را بررسی کن.",
      "در تنظیمات معمول به Vault و یک ارائه‌دهندهٔ اقتصاد نیاز داری. Vault خودش حساب پولی ایجاد نمی‌کند."
    ]
  },
  {
    "id": "economyshopgui",
    "name": "EconomyShopGUI",
    "cat": "economy",
    "label": "اقتصاد",
    "tags": [
      "فروشگاه گرافیکی",
      "Modrinth"
    ],
    "desc": "ساخت فروشگاه مرکزی با دسته‌بندی و قیمت خرید و فروش.",
    "url": "https://modrinth.com/plugin/economyshopgui/versions",
    "usage": "مدیر می‌تواند مواد ساختمانی را برای خرید عرضه کند و محصولات کشاورزی را از بازیکنان بخرد. منو برای هر کالا قیمت و مقدار انتخابی دارد.",
    "guide": [
      "پس از اتصال اقتصاد، یک بخش کوچک بساز. شناسهٔ آیتم، جایگاه منو و قیمت دو جهت را تنظیم کن. دسترسی دسته را به گروه بازیکنان بده.",
      "/shop",
      "با حساب عادی خرید و فروش یک کالا را امتحان کن. درآمد فروش محصول ساخته‌شده را با هزینهٔ مواد اولیه مقایسه کن تا چرخهٔ سود نامحدود ایجاد نشود.",
      "برای اقتصاد پولی پیش‌فرض، Vault و پلاگین اقتصاد لازم است. امکانات نسخهٔ رایگان و Premium فرق دارند."
    ]
  },
  {
    "id": "ajleaderboards",
    "name": "ajLeaderboards",
    "cat": "gameplay",
    "label": "گیم‌پلی",
    "tags": [
      "لیدربورد",
      "Modrinth"
    ],
    "desc": "رتبه‌بندی بازیکنان بر اساس آمار عددی PlaceholderAPI.",
    "url": "https://modrinth.com/plugin/ajleaderboards/versions",
    "usage": "برای مسابقهٔ هفتگی یا تابلوی برترین بازیکنان، مقدار یک شاخص مثل زمان بازی را جمع‌آوری کن و رتبه‌ها را در نمایشگر سازگار نشان بده.",
    "guide": [
      "PlaceholderAPI و افزونهٔ دادهٔ شاخص را آماده کن. ابتدا مقدار شاخص را برای یک بازیکن بخوان. سپس نام شاخص را بدون علامت درصد به فهرست تابلوها اضافه کن.",
      "/papi parse me %statistic_player_kills% → /ajlb add statistic_player_kills",
      "با دو حساب دارای آمار متفاوت، بعد از دورهٔ به‌روزرسانی ترتیب را بررسی کن. اگر متن خام برگشت، نصب و بارگذاری بستهٔ Statistic را بررسی کن.",
      "به PlaceholderAPI و منبع عددی نیاز دارد. برای نمایش شناور از پلاگین هولوگرام سازگار استفاده کن."
    ]
  }
];
const artwork = {
  "luckperms": {
    "icon": "art/luckperms.webp",
    "docs": "https://luckperms.net/wiki"
  },
  "essentialsx": {
    "icon": "art/essentialsx.webp",
    "docs": "https://essentialsx.net/wiki/Home.html",
    "source": "https://cdn.modrinth.com/data/hXiIvTyT/images/13f67ee7b9087ec9744de203383b6c3779a16e4a.png",
    "preview": "art/essentialsx-view.png"
  },
  "worldedit": {
    "icon": "art/worldedit.webp",
    "docs": "https://worldedit.enginehub.org/en/latest/"
  },
  "worldguard": {
    "icon": "art/worldguard.webp",
    "docs": "https://worldguard.enginehub.org/"
  },
  "coreprotect": {
    "icon": "art/coreprotect.png",
    "docs": "https://docs.coreprotect.net",
    "source": "https://cdn.modrinth.com/data/Lu3KuzdV/images/879328a316f9fee627adaf57939f3d7b7d677729_350.webp",
    "preview": "art/coreprotect-view.webp"
  },
  "vault": {
    "icon": "art/vault.png"
  },
  "viaversion": {
    "icon": "art/viaversion.webp",
    "docs": "https://modrinth.com/plugin/viaversion"
  },
  "geyser": {
    "icon": "art/geyser.webp",
    "docs": "https://wiki.geysermc.org"
  },
  "placeholderapi": {
    "icon": "art/placeholderapi.webp",
    "docs": "https://wiki.placeholderapi.com/developers/creating-a-placeholderexpansion/"
  },
  "mythicmobs": {
    "icon": "art/mythicmobs.webp",
    "docs": "https://git.mythiccraft.io/mythiccraft/MythicMobs/-/wikis/home"
  },
  "shopgui": {
    "icon": "art/shopgui.png"
  },
  "chestshop": {
    "icon": "art/chestshop.webp",
    "docs": "https://www.spigotmc.org/wiki/chestshop-3/",
    "source": "https://cdn.modrinth.com/data/QI2CAnAl/images/a0bb9d3a3154dc2935862614279f405a5f483ca3.gif",
    "preview": "art/chestshop-view.gif"
  },
  "tab": {
    "icon": "art/tab.webp",
    "docs": "https://github.com/NEZNAMY/TAB/wiki",
    "source": "https://cdn.modrinth.com/data/gG7VFbG0/images/bc7a08eb063415e584ea79960878927f9b1cc068.png",
    "preview": "art/tab-view.png"
  },
  "discordsrv": {
    "icon": "art/discordsrv.png",
    "docs": "https://docs.discordsrv.com/"
  },
  "decentholograms": {
    "icon": "art/decentholograms.png",
    "docs": "https://wiki.decentholograms.eu/",
    "source": "https://cdn.modrinth.com/data/w02MKsTg/images/16118c3531f51b414cd476dc9eb1b51b8ca66d18_350.webp",
    "preview": "art/decentholograms-view.webp"
  },
  "gsit": {
    "icon": "art/gsit.png",
    "docs": "https://modrinth.com/plugin/gsit",
    "source": "https://cdn.modrinth.com/data/GOHbQGyX/images/3c973ed55f16caa0f1a124ab73dacf14f2a3ce48_350.webp",
    "preview": "art/gsit-view.webp"
  },
  "spark": {
    "icon": "art/spark.webp",
    "docs": "https://spark.lucko.me/docs"
  },
  "betterrtp": {
    "icon": "art/betterrtp.png"
  },
  "chunky": {
    "icon": "art/chunky.webp",
    "docs": "https://github.com/pop4959/Chunky/wiki"
  },
  "bluemap": {
    "icon": "art/bluemap.webp",
    "docs": "https://bluemap.bluecolored.de/wiki/",
    "source": "https://cdn.modrinth.com/data/swbUV1cr/images/c67cba34a5f833b6e95bf05c513c8ff1ef1edbf2_350.webp",
    "preview": "art/bluemap-view.webp"
  },
  "dynmap": {
    "icon": "art/dynmap.webp",
    "docs": "https://github.com/webbukkit/dynmap/wiki"
  },
  "simple-voice-chat": {
    "icon": "art/simple-voice-chat.png",
    "docs": "https://modrepo.de/minecraft/voicechat/wiki",
    "source": "https://cdn.modrinth.com/data/9eGKb6K1/images/b67e87100eb56b0095efdb80a14e43a7cce812da_350.webp",
    "preview": "art/simple-voice-chat-view.webp"
  },
  "grimac": {
    "icon": "art/grimac.webp",
    "docs": "https://github.com/GrimAnticheat/Grim/wiki"
  },
  "inventoryrollbackplus": {
    "icon": "art/inventoryrollbackplus.webp",
    "docs": "https://github.com/TechnicallyCoded/Inventory-Rollback-Plus",
    "source": "https://cdn.modrinth.com/data/XWKWAzd8/images/e3a78fa37833ca249226f06f6d35650e1781da94.png",
    "preview": "art/inventoryrollbackplus-view.png"
  },
  "multiverse-core": {
    "icon": "art/multiverse-core.webp",
    "docs": "https://mvplugins.org/core/",
    "source": "https://cdn.modrinth.com/data/3wmN97b8/images/e520de312acf45feac9e7499906f16a73a5c7b9e_350.webp",
    "preview": "art/multiverse-core-view.webp"
  },
  "skinsrestorer": {
    "icon": "art/skinsrestorer.webp",
    "docs": "https://skinsrestorer.net/docs",
    "source": "https://cdn.modrinth.com/data/TsLS8Py5/images/bf8841e0303f41b49b55e1afb58e5be206484a89_350.webp",
    "preview": "art/skinsrestorer-view.webp"
  },
  "plan": {
    "icon": "art/plan.webp",
    "docs": "https://github.com/plan-player-analytics/Plan/wiki",
    "source": "https://cdn.modrinth.com/data/wJQfHhxh/images/3e4660b2720f1a2e34ce8939f1b421acf231a3ea_350.webp",
    "preview": "art/plan-view.webp"
  },
  "fastasyncworldedit": {
    "icon": "art/fastasyncworldedit.svg",
    "docs": "https://intellectualsites.github.io/fastasyncworldedit-documentation/",
    "source": "https://cdn.modrinth.com/data/z4HZZnLr/images/d4e0bd9c7a28d283a56a9d9029e993b93aa6d943_350.webp",
    "preview": "art/fastasyncworldedit-view.webp"
  },
  "viabackwards": {
    "icon": "art/viabackwards.webp",
    "docs": "https://modrinth.com/plugin/viabackwards"
  },
  "axgraves": {
    "icon": "art/axgraves.webp",
    "docs": "https://docs.artillex-studios.com/axgraves.html",
    "source": "https://cdn.modrinth.com/data/Cz6msz34/images/0f90400fb914cae00957a0cf98afef4ca3937c5c_350.webp",
    "preview": "art/axgraves-view.webp"
  },
  "axtrade": {
    "icon": "art/axtrade.webp",
    "docs": "https://docs.artillex-studios.com/axtrade.html",
    "source": "https://cdn.modrinth.com/data/nZSk44a8/images/03dbafef4dad042e28848fc70862aa2062875d1f_350.webp",
    "preview": "art/axtrade-view.webp"
  },
  "skript": {
    "icon": "art/skript.webp",
    "docs": "https://docs.skriptlang.org/",
    "source": "https://cdn.modrinth.com/data/xFNYAvMk/images/d15f94cddfb3f4a3264d1a05af237010feeecc97_350.webp",
    "preview": "art/skript-view.webp"
  },
  "griefprevention": {
    "icon": "art/griefprevention.webp",
    "docs": "https://docs.griefprevention.com/"
  },
  "minimotd": {
    "icon": "art/minimotd.webp",
    "docs": "https://github.com/jpenilla/MiniMOTD/wiki",
    "source": "https://cdn.modrinth.com/data/16vhQOQN/images/8e4b2601c19c00c9913e4d35dcf6c28c9bed7c55_350.webp",
    "preview": "art/minimotd-view.webp"
  },
  "huskhomes": {
    "icon": "art/huskhomes.webp",
    "docs": "https://william278.net/docs/huskhomes",
    "source": "https://cdn.modrinth.com/data/J6U9o3JG/images/e3562158e4b76f2fc213b8c076143d1bec812e36.gif",
    "preview": "art/huskhomes-view.gif"
  },
  "quickshop-hikari": {
    "icon": "art/quickshop-hikari.png",
    "docs": "https://quickshop-community.github.io/QuickShop-Hikari-Documents/",
    "source": "https://cdn.modrinth.com/data/ijC5dDkD/images/b098077c96a81fe632783449093f143be83d3058.gif",
    "preview": "art/quickshop-hikari-view.gif"
  },
  "economyshopgui": {
    "icon": "art/economyshopgui.webp",
    "docs": "https://wiki.gpplugins.com/economyshopgui",
    "source": "https://cdn.modrinth.com/data/khsXZqla/images/8b5749252d3e3db9b4b4bf0160a03b0d19e0aabd_350.webp",
    "preview": "art/economyshopgui-view.webp"
  },
  "ajleaderboards": {
    "icon": "art/ajleaderboards.png",
    "docs": "https://wiki.ajg0702.us/ajleaderboards/",
    "source": "https://cdn.modrinth.com/data/C9BKEl8Y/images/1290335ae3559ad2b200a4ab55f65b3822806c5f_350.webp",
    "preview": "art/ajleaderboards-view.webp"
  },
  "aibuilder": {
    "icon": "art/aibuilder.svg",
    "docs": "aibuilder.html"
  },
  "roleplay-pack": {
    "icon": "art/roleplay-pack.svg",
    "docs": "roleplay-pack.html"
  }
};
function pluginImage(p){
 const a=artwork[p.id];
 return '<img class="plugin-image '+(p.paid?'cover':'icon')+'" src="'+a.icon+'" alt="'+p.name+'">';
}
function showGuide(p){
 const a=artwork[p.id], body=document.getElementById('guideBody'),links=document.getElementById('guideLinks');
 body.replaceChildren();
 links.replaceChildren();
 function add(tag,text){
  const node=document.createElement(tag);
  node.textContent=text;
  body.append(node);
  return node;
 }
 function link(url,title){
  const el=document.createElement('a');
  el.href=url;
  el.textContent=title;
  if(url.endsWith('.json'))el.download='';
  else {el.target='_blank';el.rel='noopener noreferrer'}
  links.append(el);
 }
 if(p.usage){
  add('h4','کاربرد در سرور');
  add('p',p.usage);
  add('h4','قبل از شروع');
  add('p','در انتخاب نسخه، پلتفرم و نسخهٔ ماینکرفت سرورت را مشخص کن. نیازمندی جاوا و وابستگی‌های همان انتشار را بررسی کن. برای سرور مستقل، هنگام خاموشی فایل JAR را در plugins بگذار. بعد از شروع کامل، گزارش بارگذاری را بخوان.');
 }
 if(a.preview){
  const img=add('img','');
  img.src=a.preview;img.alt='تصویر منتشرشده توسط سازندهٔ '+p.name;img.className='plugin-image';
  link(a.source,'تصویر اصلی سازنده ↗');
 }
 add('small',p.paid?(p.id==='aibuilder'?'نمای سه‌بعدی نقشهٔ نمونه، طراحی کرفت‌پلاگ':'تصویرسازی اختصاصی کرفت‌پلاگ'):(a.preview?'تصویر از گالری رسمی پروژه':'نشان رسمی پروژه'));
 if(p.id==='aibuilder'){
  add('p','نمونهٔ سه‌طبقه با بالکن، راه‌پله و پشت‌بام. پیش از اجرا از زمین پشتیبان بگیر و یک فضای خالی ۱۷ × ۱۷ × ۱۵ بلوکی در نظر بگیر.');
  link('apartment-tower.json','دانلود آپارتمان سه‌طبقه ↓');
 }
 if(a.docs)link(a.docs,p.paid?'صفحهٔ محصول ↗':'راهنمای سازنده ↗');
}
