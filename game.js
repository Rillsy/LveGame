const gameArea = document.getElementById("game-area");
const moodBar = document.getElementById("mood-bar");
const dialog = document.getElementById("dialog");
const timeText = document.getElementById("time");
const character = document.getElementById("character");

let mood = 50;
let time = 30;

const items = [
  { icon: "🍫", value: 10, msg: "Nah gitu dong 😌" },
  { icon: "😂", value: 15, msg: "HAHA aku ketawa 😆" },
  { icon: "☕", value: 5,  msg: "Lumayan sih ☕" },
  { icon: "😡", value: -15, msg: "EH KOK ITU 😭" },
  { icon: "😴", value: -10, msg: "Aku ngantuk sekarang 😪" }
];

function spawnItem() {
  const itemData = items[Math.floor(Math.random() * items.length)];
  const el = document.createElement("div");
  el.className = "item";
  el.textContent = itemData.icon;

  const size = 40;
  el.style.left = Math.random() * (gameArea.clientWidth - size) + "px";
  el.style.top = Math.random() * (gameArea.clientHeight - size) + "px";

 function handleTap(e) {
  e.preventDefault(); // cegah delay & scroll
  mood += itemData.value;
  mood = Math.max(0, Math.min(100, mood));
  moodBar.style.width = mood + "%";
  dialog.textContent = itemData.msg;

  character.textContent = mood >= 70 ? "😍" : mood <= 30 ? "😡" : "😊";
  el.remove();
}

el.addEventListener("touchstart", handleTap, { passive: false });
el.addEventListener("click", handleTap);


  gameArea.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

const spawnLoop = setInterval(spawnItem, 800);

const timer = setInterval(() => {
  time--;
  timeText.textContent = time + "s";

 if (time <= 0) {
  clearInterval(timer);
  clearInterval(spawnLoop);

  if (mood >= 100) {
    document.body.innerHTML = `
      <div style="
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        background:linear-gradient(#ffd6e8,#cce7ff);
        font-family:Poppins;
        text-align:center;
        padding:20px;
      ">
        <div style="
          background:white;
          padding:25px;
          border-radius:20px;
          max-width:350px;
          box-shadow:0 15px 30px rgba(0,0,0,.2);
        ">
          <h2>💖 Surprise 💖</h2>
          <p>
            Kamu berhasil jaga mood aku hari ini 🥹<br><br>
            Makasih ya udah selalu sabar,<br>
            lucu, dan bikin aku ketawa 😆💕<br><br>
            <b>Aku sayang kamu 🤍</b>
          </p>
        </div>
      </div>
    `;
  } else {
    alert("Aku ngambek dikit… tapi tetep cinta 😝");
  }
}

}, 1000);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
