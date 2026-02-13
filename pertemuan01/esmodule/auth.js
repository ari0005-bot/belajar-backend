import { users } from "./data.js";

export function login(email, password) {
  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Email atau password salah");
  }

  localStorage.setItem(
    "userLogin",
    JSON.stringify({
      email: user.email,
      role: user.role
    })
  );

  return user.role;
}

export function logout() {
  localStorage.removeItem("userLogin");
}

export function getUser() {
  return JSON.parse(localStorage.getItem("userLogin"));
}
