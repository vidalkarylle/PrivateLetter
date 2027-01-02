
const envelope = document.getElementById("envelope");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");
const instruction = document.getElementById("instruction");
const snoopy = document.getElementById("snoopy");
const woodstock = document.getElementById("woodstock");
const polkaRain = document.getElementById("polkaRain");

const foldedLetter = document.getElementById("foldedLetter");
const letterCard = document.querySelector(".letter-card");
const confettiContainer = document.getElementById("confettiContainer");

const letterBody = document.getElementById("letterBody");
const letterSignature = document.getElementById("letterSignature");

const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");

const batmanScreen = document.getElementById("batmanScreen");
const batmanButton = document.getElementById("batmanButton");

const tapHearts = document.getElementById("tapHearts");
const sleepySnoopy = document.getElementById("sleepySnoopy");

let openTimer = null;
let closeTimer = null;
let unfoldTimer = null;
let idleTimer = null;
let signatureStarted = false;


// SLEEPY SNOOPY IDLE TIMER
function resetIdleTimer() {
  clearTimeout(idleTimer);

  if (!sleepySnoopy) return;

  sleepySnoopy.classList.remove("show");

  // Only show on homepage, never during intros or letter
  if (
    !introScreen.classList.contains("hide") ||
    !batmanScreen.classList.contains("hide") ||
    letterModal.classList.contains("show")
  ) {
    return;
  }

  idleTimer = setTimeout(() => {
    if (
      introScreen.classList.contains("hide") &&
      batmanScreen.classList.contains("hide") &&
      !letterModal.classList.contains("show")
    ) {
      sleepySnoopy.classList.add("show");
    }
  }, 8000);
}


// OPEN ENVELOPE
function openEnvelope() {
  if (
    letterModal.classList.contains("show") ||
    envelope.classList.contains("open")
  ) return;

  clearTimeout(openTimer);
  clearTimeout(closeTimer);

  // Hide sleepy Snoopy while opening letter
  clearTimeout(idleTimer);
  if (sleepySnoopy) sleepySnoopy.classList.remove("show");

  envelope.classList.add("open");
  instruction.textContent = "";

  openTimer = setTimeout(() => {
    letterModal.classList.add("show");
    letterModal.setAttribute("aria-hidden", "false");
    closeLetter.focus();
  }, 550);

  if (snoopy) {
    snoopy.style.animation = "snoopy-bob 0.7s ease-in-out 2";
  }

  if (woodstock) {
    woodstock.style.transform = "translateY(-25px) rotate(15deg)";
  }
}


// PINK CONFETTI
function launchConfetti() {
  if (!confettiContainer) return;

  const colors = [
    "#F8BBD0",
    "#F48FB1",
    "#FCE4EC",
    "#E8A7B8",
    "#FFD6E0",
    "#FFFFFF",
    "#D98DA3"
  ];

  confettiContainer.replaceChildren();

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");

    piece.classList.add("confetti");

    const angle = Math.random() * Math.PI * 2;
    const distance = 180 + Math.random() * 330;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    const size = 5 + Math.random() * 7;
    const duration = 1.5 + Math.random() * 0.7;
    const delay = Math.random() * 0.12;

    piece.style.setProperty("--x", `${x}px`);
    piece.style.setProperty("--y", `${y}px`);
    piece.style.setProperty("--size", `${size}px`);

    piece.style.setProperty(
      "--color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    piece.style.setProperty(
      "--rotation",
      `${Math.random() * 900 - 450}deg`
    );

    piece.style.setProperty("--duration", `${duration}s`);

    piece.style.setProperty(
      "--radius",
      Math.random() > 0.5 ? "50%" : "2px"
    );

    piece.style.animationDelay = `${delay}s`;

    confettiContainer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, (duration + delay) * 1000 + 100);
  }
}


// UNFOLD LETTER
function unfoldLetter() {
  if (letterCard.classList.contains("unfolded")) return;

  clearTimeout(unfoldTimer);

  foldedLetter.classList.add("opened");

  unfoldTimer = setTimeout(() => {
    letterCard.classList.add("unfolded");
    launchConfetti();
  }, 400);
}


// SIGNATURE SCROLL DETECTION
if (letterBody && letterSignature) {
  letterBody.addEventListener("scroll", () => {
    const atBottom =
      letterBody.scrollTop + letterBody.clientHeight >=
      letterBody.scrollHeight - 2;

    if (atBottom && !signatureStarted) {
      signatureStarted = true;
      letterSignature.classList.add("write");
    }
  });
}


// CLOSE LETTER
function closeEnvelope() {
  clearTimeout(openTimer);
  clearTimeout(closeTimer);
  clearTimeout(unfoldTimer);

  letterModal.classList.remove("show");
  letterModal.setAttribute("aria-hidden", "true");

  // RESET LETTER
  letterCard.classList.remove("unfolded");
  foldedLetter.classList.remove("opened");

  // RESET SCROLL
  if (letterBody) {
    letterBody.scrollTop = 0;
  }

  // RESET SIGNATURE
  signatureStarted = false;

  if (letterSignature) {
    letterSignature.classList.remove("write");
  }

  // RESET CONFETTI
  if (confettiContainer) {
    confettiContainer.replaceChildren();
  }

  closeTimer = setTimeout(() => {
    envelope.classList.remove("open");
    instruction.textContent = "";

    // Start homepage idle timer again
    resetIdleTimer();

    envelope.focus();
  }, 350);
}


// EVENT LISTENERS
envelope.addEventListener("click", openEnvelope);
closeLetter.addEventListener("click", closeEnvelope);
foldedLetter.addEventListener("click", unfoldLetter);


// CLOSE OUTSIDE LETTER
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


// SECRET INTRO SEQUENCE
enterButton.addEventListener("click", () => {
  introScreen.classList.add("hide");
});

batmanButton.addEventListener("click", () => {
  batmanScreen.classList.add("hide");

  // Start idle timer after entering the actual website
  setTimeout(resetIdleTimer, 1200);
});


// TAP HEART EFFECT
document.addEventListener("pointerdown", function(e) {
  if (
    !introScreen.classList.contains("hide") ||
    !batmanScreen.classList.contains("hide")
  ) return;

  if (!tapHearts) return;

  const heart = document.createElement("span");

  heart.className = "tap-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";

  tapHearts.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
}, true);


// DETECT USER ACTIVITY FOR SLEEPY SNOOPY
document.addEventListener("pointerdown", resetIdleTimer, true);
document.addEventListener("keydown", resetIdleTimer);
document.addEventListener("scroll", resetIdleTimer, true);




