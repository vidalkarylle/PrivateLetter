
const envelope = document.getElementById("envelope");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");
const instruction = document.getElementById("instruction");
const snoopy = document.getElementById("snoopy");
const woodstock = document.getElementById("woodstock");
const polkaRain = document.getElementById("polkaRain");

let openTimer = null;
let closeTimer = null;

// OPEN ENVELOPE
function openEnvelope() {
  if (letterModal.classList.contains("show")) return;

  clearTimeout(openTimer);
  clearTimeout(closeTimer);

  envelope.classList.add("open");
  instruction.textContent = "a little letter, just for you ♡";

  openTimer = setTimeout(() => {
    letterModal.classList.add("show");
    letterModal.setAttribute("aria-hidden", "false");
    closeLetter.focus();
  }, 650);

  if (snoopy) {
    snoopy.style.animation = "snoopy-bob 0.7s ease-in-out 2";
  }

  if (woodstock) {
    woodstock.style.transform = "translateY(-25px) rotate(15deg)";
  }
}

// CLOSE LETTER
function closeEnvelope() {
  clearTimeout(openTimer);
  clearTimeout(closeTimer);

  letterModal.classList.remove("show");
  letterModal.setAttribute("aria-hidden", "true");

  closeTimer = setTimeout(() => {
    envelope.classList.remove("open");
    instruction.textContent = "tap the envelope to open it ♡";
    envelope.focus();
  }, 350);
}

// EVENT LISTENERS
envelope.addEventListener("click", openEnvelope);

closeLetter.addEventListener("click", closeEnvelope);

// CLOSE WHEN CLICKING OUTSIDE THE LETTER
letterModal.addEventListener("click", (event) => {
  if (event.target === letterModal) {
    closeEnvelope();
  }
});

// CLOSE USING ESCAPE
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    letterModal.classList.contains("show")
  ) {
    closeEnvelope();
  }
});

// POLKA DOT RAIN
if (polkaRain) {
  for (let i = 0; i < 100; i++) {
    const dot = document.createElement("span");

    dot.style.left = Math.random() * 100 + "%";
    dot.style.animationDuration = (3 + Math.random() * 5) + "s";
    dot.style.animationDelay = Math.random() * 5 + "s";

    const size = 4 + Math.random() * 7;
    dot.style.width = size + "px";
    dot.style.height = size + "px";

    polkaRain.appendChild(dot);
  }
}
