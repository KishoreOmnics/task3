// const gotoCart = document.querySelector(".cart-items-button");
let Role = "User";
const roleTab = document.querySelector(".user");

const loginbtn = document.querySelector(".login-button");
const btn = document.querySelector(".LoginFormBtn");
// gotoCart.addEventListener("click", () => {
//   window.location.href = "cart.html";
// });

function selectRole(role) {
  Role = role;
}
btn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorEl = document.getElementById("login-error");

  if (Role === "admin") {
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("loginRole", "admin");
      // loginbtn.innerText = "LogOut";
      window.location.href = "index.html";
    } else {
      errorEl.textContent = "Invalid admin credentials";
    }
  } else {
    if (email && password) {
      localStorage.setItem("loginRole", "user");
      window.location.href = "User.html";
    } else {
      errorEl.textContent = "Enter valid user credentials";
    }
  }
  document.querySelector(".login-button").style.display = "none";
});

function selectRole(role) {
  Role = role;
  document
    .querySelectorAll(".tabs button")
    .forEach((btn) => btn.classList.remove("active"));
  const buttons = document.querySelectorAll(".tabs button");
  if (role === "user") buttons[0].classList.toggle("active");
  else buttons[1].classList.add("active");
}
