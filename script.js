alert("welcome to Design By Malaika");
const images = document.querySelectorAll(".image-container img");

images.forEach(img => {
  img.addEventListener("click", () => {
    alert("Beautiful design by Malaika 💖");
  });
});
