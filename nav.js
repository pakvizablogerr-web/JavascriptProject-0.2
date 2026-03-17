let token     = localStorage.getItem("token");
let firstName = localStorage.getItem("firstName");
let navLinks  = document.querySelector(".nav-links");
let burger    = document.querySelector(".burger");
let nav       = document.querySelector("nav");

if (token) {
  let allLinks = document.querySelectorAll(".nav-links a");
  allLinks.forEach((link) => {
    if (link.href.includes("login.html") || link.href.includes("register.html")) {
      link.remove();
    }
  });

  let userSpan = document.createElement("span");
  userSpan.textContent = "👤 " + (firstName || "User");
  userSpan.style.color = "#5bc0de";
  userSpan.style.fontSize = "14px";
  navLinks.appendChild(userSpan);

  let logoutLink = document.createElement("a");
  logoutLink.textContent = "Logout";
  logoutLink.href = "#";
  logoutLink.style.color = "red";

  logoutLink.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    window.location.href = "index.html";
  });

  navLinks.appendChild(logoutLink);
}

burger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  burger.classList.toggle("active");
});