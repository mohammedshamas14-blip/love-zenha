const card = document.getElementById("card");
const cord = document.getElementById("cord");
const title = document.getElementById("title");
const text = document.getElementById("text");

let startY = 0;
let dragging = false;
let activated = false;

const maxPull = 100;

function getY(e) {
  return e.touches ? e.touches[0].clientY : e.clientY;
}

card.addEventListener("touchstart", start);
card.addEventListener("mousedown", start);

function start(e) {
  if (activated) return;
  dragging = true;
  startY = getY(e);
}

document.addEventListener("touchmove", move, { passive: false });
document.addEventListener("mousemove", move);

function move(e) {
  if (!dragging || activated) return;
  e.preventDefault();

  const pull = getY(e) - startY;

  if (pull > 0 && pull <= maxPull) {
    cord.style.height = 140 + pull + "px";
  }
}

document.addEventListener("touchend", end);
document.addEventListener("mouseup", end);

function end() {
  if (!dragging) return;
  dragging = false;

  const pulled = parseInt(cord.style.height) || 140;

  if (pulled >= 140 + maxPull - 5) {
    activated = true;

    title.innerText = "Surprise 💖";
    text.innerText = "I made this just for you 🥹";

    // Small delay so she sees the message
    setTimeout(() => {
      window.location.href = "page2.html";
    }, 1200); // 1.2 seconds
  } else {
    cord.style.height = "140px";
  }
}
