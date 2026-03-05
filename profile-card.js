/*function openModal() {
  document.getElementById('modalOverlay').style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('modalOverlay').style.display = 'none';
  });
});
*/

const statuses = [
    {
      image: "https://via.placeholder.com/300x200",
      text: "Busy week ahead! 🎂 Working on several orders...",
    },
    {
      image: "https://via.placeholder.com/300x200/0000FF",
      text: "Here's another cool hustle update...",
    },
    {
      image: "https://via.placeholder.com/300x200/008000",
      text: "Final prep for the market this weekend 💼",
    }
  ];

  let currentStatus = 0;
  let autoPlayTimer = null;
  let profileCards = [];

  let viewer, statusImage, statusText;

  function updateStatusViewer(index) {
  const card = profileCards[index];
  if (!card) return;

  const image = card.querySelector(".status-image")?.src || "";
  const text = card.querySelector(".status-text")?.textContent || "";

  statusImage.src = image;
  statusText.textContent = text;
  viewer.style.display = "flex";

  clearTimeout(autoPlayTimer);
  autoPlayTimer = setTimeout(closeStatus, 5000);
}

// Open full-screen status viewer using content from the clicked card


function openStatusFromCard(card) {
  currentStatus = profileCards.indexOf(card);
  updateStatusViewer(currentStatus);
}

// Close the full-screen status viewer
function closeStatus() {
  statusViewer.style.display = "none";
  clearTimeout(autoPlayTimer);
}

// Previous and next buttons are disabled (single status mode)
function prevStatus() {
  if (currentStatus > 0) {
    currentStatus--;
    updateStatusViewer(currentStatus);
  }
}

function nextStatus() {
  if (currentStatus < profileCards.length - 1) {
    currentStatus++;
    updateStatusViewer(currentStatus);
  }
}

// Add click listeners after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {

   const viewer = document.getElementById("statusViewer");
  const slide = document.getElementById("statusSlide");
  const statusImage = document.getElementById("statusImage");
  const statusText = document.getElementById("statusText");
  profileCards = Array.from(document.querySelectorAll(".profile-card"));

  profileCards.forEach((card) => {
    card.addEventListener("click", () => openStatusFromCard(card));
  });

  const navButtons = document.querySelectorAll(".status-nav button");
  if (navButtons.length === 3) {
    navButtons[0].addEventListener("click", prevStatus);
    navButtons[1].addEventListener("click", closeStatus);
    navButtons[2].addEventListener("click", nextStatus);
  }
});






