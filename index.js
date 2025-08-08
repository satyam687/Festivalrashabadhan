  //Countdown Logic
const countdownElement = document.getElementById("countdown");

const startDate = new Date("2025-07-24T00:00:00");
const endDate = new Date("2025-08-09T00:00:00");

function updateCountdown() {
  const now = new Date();

  if (now < startDate) {
    countdownElement.innerHTML = `Countdown starts on ${startDate.toDateString()}`;
  } else if (now >= endDate) {
    countdownElement.innerHTML = "🎉 Happy Raksha Bandhan! 🎉";
  } else {
    const remainingTime = endDate - now;
    const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((remainingTime / (1000 * 60)) % 60);
    const seconds = Math.floor((remainingTime / 1000) % 60);

    countdownElement.innerHTML =
      `Time left for Raksha Bandhan:⏳  ${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
}

setInterval(updateCountdown, 1000);
updateCountdown(); // initial call

 //Show/hide section logic
function showSection(sectionId) {
  const sections = ["home", "sweet", "gulab", "laddu"];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = id === sectionId ? "grid" : "none";
    }
  });
}

// Initialize view
document.addEventListener("DOMContentLoaded", () => {
  showSection("home"); // Default section on load
});


  // name display for array from
 
   const sisterNames = ["Sheetal", "Seema", "Radhika", "Khushi"];
  const aside = document.querySelector(".sat");

  // Create only one card
  const card = document.createElement("div");
  card.className = "rakhi-card";

  // Initial message structure
  card.innerHTML = `
    <p class="animated-text" id="sister-message">
      🏵️ Happy Raksha Bandhan <br>
      Satyam Raksha Bandhan, I wish to say <br>
      ❤️ Happy Raksha Bandhan.<br>
      Lovely Sister, ${sisterNames[0]}
    </p>
  `;

  aside.appendChild(card);

  let index = 1; // start from second name because first is already shown

  function updateMessage() {
    const textElement = document.getElementById("sister-message");
    textElement.innerHTML = `
      🏵️ Happy Raksha Bandhan <br>
      Satyam Raksha Bandhan, I wish to say <br>
      ❤️ Happy Raksha Bandhan.<br>
      Lovely Sister, ${sisterNames[index]}
    `;
    index = (index + 1) % sisterNames.length;
  }

  // Start rotating names every 2 seconds
  setInterval(updateMessage, 2000);

    const giftBox = document.getElementById("giftBox");

    // Mouse over opens the gift
    giftBox.addEventListener("mouseover", () => {
      giftBox.classList.add("opened");
    });

    // Mouse down closes the gift
    giftBox.addEventListener("mousedown", () => {
      giftBox.classList.remove("opened");
    });

 // add audio
    window.onload = function () {
    const audio = document.getElementById('backgroundAudio');
    const playlist = ['audio/rasha.mp3', 'audio/rasha2.mp3'];
    let current = 0;

    function playNext() {
      if (current >= playlist.length) current = 0;
      audio.src = playlist[current];
      audio.play().catch(err => {
        console.log("Autoplay blocked or error:", err);
      });
      current++;
    }

    window.startAudio = function () {
      playNext();
      audio.addEventListener('ended', playNext);
      document.getElementById('startButton').style.display = 'none';
    };
  };