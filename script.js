const gate = document.getElementById("gate");
const site = document.getElementById("site");
const password = document.getElementById("password");
const error = document.getElementById("error");

function unlock() {
 if (password.value.replace(/\D/g, "") === "2362008") {
    gate.classList.add("hidden");
    site.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "smooth"});
  } else {
    error.textContent = "مش دي كلمة السر 🙈 جربي تاني.";
    password.value = "";
    password.focus();
  }
}
document.getElementById("unlockBtn").addEventListener("click", unlock);
password.addEventListener("keydown", e => { if (e.key === "Enter") unlock(); });

document.getElementById("goGallery").addEventListener("click", () => {
  document.getElementById("gallery").scrollIntoView({behavior: "smooth"});
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  const message = document.getElementById("finalMessage");
  message.classList.remove("hidden");
  message.scrollIntoView({behavior: "smooth", block: "center"});
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.remove("hidden");
  });
});
function closeLightbox() {
  lightbox.classList.add("hidden");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
