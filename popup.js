const quotes = [
  "you are doing better than you think",
  "slow progress is still progress",
  "rest and reset",
  "small steps every day",
  "you matter",
  "keep showing up"
];

const pet = document.getElementById("pet");
const quoteEl = document.getElementById("quote");

/* DAILY QUOTE (saved) */
function loadQuote() {
  chrome.storage.local.get(["dailyQuote", "date"], (result) => {
    const today = new Date().toDateString();

    if (result.date === today) {
      quoteEl.textContent = result.dailyQuote;
    } else {
      const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
      chrome.storage.local.set({
        dailyQuote: newQuote,
        date: today
      });
      quoteEl.textContent = newQuote;
    }
  });
}

loadQuote();

/* NEW QUOTE BUTTON */
document.getElementById("newQuote").addEventListener("click", () => {
  const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = newQuote;
});

/* MINI PET REACTIONS */
pet.addEventListener("click", () => {
  const faces = ["◕‿◕", "≧◡≦", "•ᴗ•", "◠‿◠", "✧◡✧"];
  pet.textContent = faces[Math.floor(Math.random() * faces.length)];
});

/* STUDY TIMER */
let timerRunning = false;

document.getElementById("timerBtn").addEventListener("click", () => {
  if (timerRunning) return;

  timerRunning = true;
  let time = 25 * 60;

  const interval = setInterval(() => {
    time--;
    document.getElementById("timerBtn").textContent =
      Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");

    if (time <= 0) {
      clearInterval(interval);
      document.getElementById("timerBtn").textContent = "done!";
      timerRunning = false;
    }
  }, 1000);
});

/* LOFI MUSIC */
const audio = document.getElementById("lofiAudio");

document.getElementById("musicBtn").addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});