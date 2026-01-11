
function updateClock() {
    const now = new Date();

    document.getElementById("clock").innerText =
        now.toLocaleTimeString("id-ID", { hour12: false });

    document.getElementById("date").innerText =
        now.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

setInterval(updateClock, 1000);
updateClock();


const prayerTimes = [
    { id: "fajr", time: "04:20" },
    { id: "Dhuha", time: "07:30" },
    { id: "dhuhr", time: "11:59" },
    { id: "asr", time: "15:24" },
    { id: "maghrib", time: "18:13" },
    { id: "isha", time: "19:29" }
];

const adzanAudio = document.getElementById("adzanAudio");
let soundEnabled = false;
let playedToday = {};


function enableSound() {
    adzanAudio.play()
        .then(() => {
            adzanAudio.pause();
            adzanAudio.currentTime = 0;
            soundEnabled = true;

            alert("🔊 Suara adzan aktif");
            document.getElementById("soundBtn")?.remove();
        })
        .catch(() => {
            alert("Klik sekali lagi");
        });
}


function checkPrayer() {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();


    document.querySelectorAll(".card")
        .forEach(card => card.classList.remove("active"));

    for (let i = 0; i < prayerTimes.length; i++) {
        const [h, m] = prayerTimes[i].time.split(":").map(Number);
        const start = h * 60 + m;

        const next = prayerTimes[i + 1]
            ? prayerTimes[i + 1].time.split(":").map(Number)
            : null;

        const end = next
            ? next[0] * 60 + next[1]
            : 1440;

        if (currentMinutes >= start && currentMinutes < end) {
            const card = document
                .getElementById(prayerTimes[i].id)
                .parentElement;

            card.classList.add("active");

       
            const key = prayerTimes[i].id + now.toDateString();
            if (currentMinutes === start && !playedToday[key] && soundEnabled) {
                adzanAudio.currentTime = 0;
                adzanAudio.play();
                playedToday[key] = true;
            }

            break;
        }
    }
}

setInterval(checkPrayer, 1000);
checkPrayer();
