
const envelope = document.getElementById("envelope");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");
const instruction = document.getElementById("instruction");
const snoopy = document.getElementById("snoopy");
const woodstock = document.getElementById("woodstock");

// OPEN ENVELOPE
function openEnvelope() {
  envelope.classList.add("open");

  instruction.textContent = "a little letter, just for you ♡";

  // Show the letter after the envelope animation
  setTimeout(() => {
    letterModal.classList.add("show");
    letterModal.setAttribute("aria-hidden", "false");
    closeLetter.focus();
  }, 650);

  // Little character animations
  if (snoopy) {
    snoopy.style.animation = "snoopy-bob 0.7s ease-in-out 2";
  }

  if (woodstock) {
    woodstock.style.transform = "translateY(-25px) rotate(15deg)";
  }
}

// CLOSE LETTER
function closeEnvelope() {
  letterModal.classList.remove("show");
  letterModal.setAttribute("aria-hidden", "true");

  setTimeout(() => {
    envelope.classList.remove("open");
    instruction.textContent = "tap the envelope to open it ♡";
  }, 350);

  envelope.focus();
}

// EVENT LISTENERS
envelope.addEventListener("click", openEnvelope);

closeLetter.addEventListener("click", closeEnvelope);

// Close when clicking outside the letter
letterModal.addEventListener("click", (event) => {
  if (event.target === letterModal) {
    closeEnvelope();
  }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    letterModal.classList.contains("show")
  ) {
    closeEnvelope();
  }
});

const polkaRain = document.getElementById("polkaRain");

for (let i = 0; i < 300; i++) {
  const dot = document.createElement("span");

  dot.style.left = Math.random() * 100 + "%";
  dot.style.animationDuration = (3 + Math.random() * 5) + "s";
  dot.style.animationDelay = Math.random() * 5 + "s";

  const size = 4 + Math.random() * 7;
  dot.style.width = size + "px";
  dot.style.height = size + "px";

  polkaRain.appendChild(dot);
}