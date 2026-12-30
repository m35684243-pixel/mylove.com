// LOVE SURPRISE 💙

// ---------- تنظیمات (این‌ها را خودت عوض کن) ----------
const START = { year: 1405, month: 9, day: 10 }; // تاریخ شروع رابطه (شمسی)
const FINAL_LETTER = `عشقِ من،
راستش چند بار خواستم این نامه را شروع کنم و هر بار فقط به صفحه‌ی خالی لبخند زدم. تقصیر خودت ؛ تا به تو فکر می‌کنم، کلمه‌ها یادم می‌ره و نیشم باز می‌شه. 😅
نمی‌دونم از کِی این‌قدر مهم شدی. فقط می‌دانم حالا هر اتفاق خوبی که می‌افتد، اولین نفری که می‌خوام خبرش کنم تویی، و هر روز بدی با یک «چطوری؟» از طرف تو قابل‌تحمل می‌شود.
دوست دارم خنده‌هایت رو، غرغرهایت رو، حتی اون لحظه‌ای که میگی «هیچی نیست» و معلومه که یه چیزی هست. 😁
قول نمی‌دهم همیشه حرف‌های قشنگ بزنم، ولی قول می‌دهم کنارت باشم، گوش بدم، و آخرین تکه‌ی غذا را هم با تو نصف کنم (این آخری را جدی بگیر، فداکاری بزرگی).
دوستت دارم، بیشتر از دیروز و احتمالاً کمتر از فردا.
با تمام قلبم،
کسی که هنوز با دیدن اسمت روی گوشی ذوق می‌کند 💙`;

// ---------- اسم‌های قابل قبول (فارسی و انگلیسی) ----------
const HER_NAMES = ["عرفان", "erfan"];
const MY_NAMES = ["سام", "sam"];

const normalize = text => text.toLowerCase()
    .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c]/g, "");
const isAllowed = (text, list) => list.map(normalize).includes(normalize(text));

const months = [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
];

const $ = id => document.getElementById(id);

// تاریخ امروز به شمسی
function getPersianDate() {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
        year: "numeric", month: "numeric", day: "numeric"
    }).formatToParts(new Date());
    const get = type => Number(parts.find(p => p.type === type).value);
    return { year: get("year"), month: get("month"), day: get("day") };
}

function calculateAge(year, month, day) {
    const today = getPersianDate();
    let age = today.year - year;
    if (month > today.month || (month === today.month && day > today.day)) age--;
    return age;
}

// تعداد روزهای هر ماه (برای بازه ۱۳۷۰ تا ۱۳۹۰)
function daysInMonth(year, month) {
    if (month <= 6) return 31;
    if (month <= 11) return 30;
    return [1370, 1375, 1379, 1383, 1387].includes(year) ? 30 : 29;
}

// تبدیل شمسی به میلادی
function jalaliToGregorian(jy, jm, jd) {
    jy += 1595;
    let days = -355668 + 365 * jy + Math.floor(jy / 33) * 8 +
        Math.floor(((jy % 33) + 3) / 4) + jd +
        (jm <= 6 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
    let gy = 400 * Math.floor(days / 146097);
    days %= 146097;
    if (days > 36524) {
        gy += 100 * Math.floor(--days / 36524);
        days %= 36524;
        if (days >= 365) days++;
    }
    gy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
    }
    // Date خودش روزِ چندمِ سال را به ماه و روز تبدیل می‌کند
    return new Date(gy, 0, days + 1);
}

const relationshipStart = jalaliToGregorian(START.year, START.month, START.day);

function updateLoveCounter() {
    const total = Math.max(0, Math.floor((Date.now() - relationshipStart) / 1000));
    $("days").textContent = Math.floor(total / 86400);
    $("hours").textContent = Math.floor((total % 86400) / 3600);
    $("minutes").textContent = Math.floor((total % 3600) / 60);
    $("seconds").textContent = total % 60;
}

function addElement(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
}

$("loveForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const value = id => $(id).value.trim();
    const name = value("partnerName");
    const birthMonth = value("birthMonth");
    const birthYear = Number(value("birthYear"));
    const birthDay = Number(value("birthDay"));
    const month = months.indexOf(birthMonth) + 1;

    if (!name || !month || !birthYear || !birthDay) {
        alert("لطفاً اطلاعات ضروری رو کامل کن 💙");
        return;
    }
    if (!Number.isInteger(birthDay) || birthDay < 1 ||
        birthDay > daysInMonth(birthYear, month)) {
        alert("این روز توی ماه تولدت وجود نداره!");
        return;
    }

    if (!isAllowed(name, HER_NAMES)) {
        alert("این که اسم تو نیست! 🤨");
        return;
    }
    if (!isAllowed(value("myName"), MY_NAMES)) {
        alert("اسم سازنده رو اشتباه گفتی، دوباره حدس بزن 😏");
        return;
    }

    const age = calculateAge(birthYear, month, birthDay);
    const result = $("loveResult");
    result.innerHTML = "";

    addElement(result, "h2", `سلام ${name} جان 💙`);
    addElement(result, "p",
        `تو متولد ${birthDay} ${birthMonth} ${birthYear} هستی و ${age} سالته!`);

    if (value("myName"))
        addElement(result, "p", `حدست درباره سازنده: ${value("myName")} 😉`);
    if (value("favoriteColor"))
        addElement(result, "p", `رنگ مورد علاقه‌ات: ${value("favoriteColor")}`);
    if (value("firstMeeting"))
        addElement(result, "p", `اولین دیدارمون از نگاه تو: ${value("firstMeeting")}`);
    addElement(result, "p", `میزان عشقت: ${value("loveLevel")} از ۱۰ 🥹`);
    if (value("message"))
        addElement(result, "p", `حرف دلت: ${value("message")}`);

    result.hidden = false;
    $("next1").hidden = false;
    $("formTitle").hidden = true;
    $("loveForm").hidden = true;

    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);
    $("loveCounter").style.display = "block";

    result.scrollIntoView({ behavior: "smooth" });
});;


