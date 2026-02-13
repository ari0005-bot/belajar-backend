import { login } from "./auth.js";

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const role = login(email, password);

    if (role === "admin") {
      window.location.href = "dasboard2.html";
    } else if (role === "staff") {
      window.location.href = "dasboard.html";
    }
  } catch (err) {
    alert(err.message);
  }
});
