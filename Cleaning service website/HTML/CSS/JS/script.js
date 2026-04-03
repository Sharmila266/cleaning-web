function playVideo() {
  alert("Play video here (YouTube modal can be added)");
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});
// simple interaction
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Plan selected!");
  });
});
let toggled = false;

function toggleImages() {
  const images = document.querySelectorAll("img");

  images.forEach(img => {
    if (!toggled) {
      img.style.filter = "grayscale(100%)";
    } else {
      img.style.filter = "none";
    }
  });

  toggled = !toggled;
}