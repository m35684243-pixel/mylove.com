// مرحله‌های سورپرایز ✨
const steps = document.querySelectorAll(".step");
let current = 0;
let score = 0;

document.querySelectorAll(".next").forEach(button => {
    button.addEventListener("click", () => {
        steps[current].hidden = true;
        steps[++current].hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// بازی قلب
$("target").addEventListener("click", function () {
    $("score").textContent = ++score;
    if (score >= 10) {
        this.hidden = true;
        $("next3").hidden = false;
        return;
    }
    this.style.left = Math.random() * 80 + "%";
    this.style.top = Math.random() * 75 + "%";
});

// نامه‌ای که تایپ می‌شود
$("envelope").addEventListener("click", function () {
    this.hidden = true;
    const letters = Array.from(FINAL_LETTER);
    let i = 0;
    const timer = setInterval(() => {
        $("letter").textContent += letters[i++];
        if (i >= letters.length) {
            clearInterval(timer);
            $("next4").hidden = false;
        }
    }, 45);
});

// دکمه «نه» فرار می‌کند
function runAway(event) {
    event.preventDefault();
    $("no").style.left = (Math.random() * 160 - 80) + "px";
    $("no").style.top = (Math.random() * 160 - 80) + "px";
}
["pointerenter", "pointerdown", "click"].forEach(type =>
    $("no").addEventListener(type, runAway));

// جشن آخر
$("yes").addEventListener("click", () => {
    $("question").textContent = "می‌دونستم! عاشقتم 💙";
    $("answers").hidden = true;
    for (let i = 0; i < 60; i++) {
        const heart = document.createElement("span");
        heart.className = "falling";
        heart.textContent = ["💙", "✨", "🤍"][i % 3];
        heart.style.left = Math.random() * 95 + "vw";
        heart.style.animationDelay = Math.random() * 3 + "s";
        document.body.append(heart);
        heart.addEventListener("animationend", () => heart.remove());
    }
});

// ---------- ایمیل خودت را اینجا بنویس ----------
const MY_EMAIL = "m35684243@gmail.com";

// اسم‌ها فقط با حروف فارسی یا انگلیسی
["partnerName", "myName"].forEach(id => {
    $(id).addEventListener("input", function () {
        this.value = this.value.replace(/[^A-Za-zء-غف-يً-ْپچژکگی\u200c ]/g, "");
    });
});

// میزان عشق فقط ۱۰ 😌
$("loveLevel").addEventListener("input", function () {
    this.value = 10;
    document.querySelector('label[for="loveLevel"]').textContent =
        "کمتر از ۱۰ نداریم 😌 همون ۱۰!";
});

// ویس و ارسال جواب‌ها
const voice = $("voice.mp3");

function sendAnswers() {
    const fields = {
        "اسمش": "partnerName", "حدسش": "myName", "روز تولد": "birthDay",
        "ماه تولد": "birthMonth", "سال تولد": "birthYear",
        "رنگ مورد علاقه": "favoriteColor", "اولین دیدار": "firstMeeting",
        "میزان عشق": "loveLevel", "پیامش": "message"
    };
    const data = { _subject: "جواب‌های سورپرایز 💙", "جواب آخر": "آره 💙" };
    for (const [title, id] of Object.entries(fields)) data[title] = $(id).value;

    fetch("https://formsubmit.co/ajax/" + MY_EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
    })
        .then(response => response.json())
        .then(reply => {
            if (String(reply.success) !== "true") throw new Error(reply.message);
            $("status").textContent = "جواب‌هات رسید دستم 💌";
        })
        .catch(error => {
            console.error(error);
            $("status").textContent = "جواب‌ها ارسال نشد، از صفحه اسکرین‌شات بگیر و برام بفرست 🙈";
        });
}

$("yes").addEventListener("click", () => {
    $("question").textContent = "می‌دونستم دوسم داری! 💙";
    voice.hidden = false;
    voice.play().catch(error => {
        console.error(error);
        $("voiceError").textContent = "ویس پخش نشد؛ دکمه پخش رو بزن 🎧";
    });
    sendAnswers();
}, { once: true });