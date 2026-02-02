const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("close");
const playarea = document.getElementById("playarea");

// Place NO next to YES initially
function placeNoButton() {
  const area = playarea.getBoundingClientRect();
  const yes = yesBtn.getBoundingClientRect();
  const no = noBtn.getBoundingClientRect();

  noBtn.style.left = (yes.right - area.left + 15) + "px";
  noBtn.style.top =
    (yes.top - area.top + (yes.height - no.height) / 2) + "px";
}

// Run away when cursor is near NO
document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const distance = Math.hypot(e.clientX - cx, e.clientY - cy);

  if (distance < 90) {
    noBtn.style.position = "fixed";

    const maxX = window.innerWidth - rect.width - 20;
    const maxY = window.innerHeight - rect.height - 20;

    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
  }
});

// YES click
yesBtn.addEventListener("click", () => {
  overlay.classList.remove("hidden");
});

// CLOSE modal
closeBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
  noBtn.style.position = "absolute";
  placeNoButton();
});

window.addEventListener("load", placeNoButton);
window.addEventListener("resize", placeNoButton);
