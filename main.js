// Navbar
let menu = document.getElementById('menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  navbar.classList.toggle('active');
};
// modal uchun
const modal = document.getElementById("resultModal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalProfit = document.getElementById("modal-profit");
const modalRole = document.getElementById("modal-role");
const closeBtn = document.querySelector(".close-btn");

document.querySelectorAll(".result-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img").src;
    const name = card.querySelector("h3").textContent;
    const profit = card.querySelectorAll("p")[0].textContent;
    const role = card.querySelectorAll("p")[1].textContent;

    modalImg.src = img;
    modalName.textContent = name;
    modalProfit.textContent = profit;
    modalRole.textContent = role;

    modal.style.display = "block";
  });
});

closeBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};
