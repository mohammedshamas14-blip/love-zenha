const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// YES → Page 3
yesBtn.addEventListener("click", () => {
  window.location.href = "page3.html";
});

// NO → RUN AWAY 😈
noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("click", moveButton);

function moveButton() {
  const card = document.querySelector(".card");

  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}
