
const welcome = document.getElementById("welcome");
const site = document.getElementById("site");

const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");
const passwordMessage = document.getElementById("passwordMessage");

// CONTRASEÑA
function unlockGift() {
  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword === "08/05") {
    welcome.classList.add("hidden");
    site.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  } else {
    passwordMessage.textContent =
      "Mmm... esa no es nuestra fecha. Probá otra vez ❤️";

    passwordInput.value = "";
    passwordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockGift);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlockGift();
  }
});

// CAJITAS SORPRESA
const surpriseCards = document.querySelectorAll(".surprise-card");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseCards.forEach((card) => {
  card.addEventListener("click", () => {
    surpriseMessage.textContent = card.dataset.message;
    surpriseMessage.classList.remove("hidden");
  });
});

// FOTO SECRETA
const secretButton = document.getElementById("secretButton");
const secretReveal = document.getElementById("secretReveal");

secretButton.addEventListener("click", () => {
  secretReveal.classList.remove("hidden");
  secretButton.textContent = "¡Sorpresa revelada! 😂";
  secretButton.disabled = true;
});

// EVITAR QUE DOS AUDIOS SUENEN A LA VEZ
const allAudios = document.querySelectorAll("audio");

allAudios.forEach((audio) => {
  audio.addEventListener("play", () => {
    allAudios.forEach((otherAudio) => {
      if (otherAudio !== audio) {
        otherAudio.pause();
      }
    });
  });
});
