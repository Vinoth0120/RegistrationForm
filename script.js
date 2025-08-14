// Register a new user
function register() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;

  if (name && email && password) {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("Registration successful!");
    window.location.href = "login.html";
  } else {
    alert("Please fill in all fields!");
  }
}

// Login existing user
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let storedEmail = localStorage.getItem("email");
  let storedPassword = localStorage.getItem("password");

  if (email === storedEmail && password === storedPassword) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "welcome.html";
  } else {
    alert("Invalid email or password!");
  }
}

// Show welcome message
if (window.location.pathname.includes("welcome.html")) {
  let loggedIn = localStorage.getItem("loggedIn");
  if (loggedIn !== "true") {
    window.location.href = "login.html";
  } else {
    let name = localStorage.getItem("name");
    document.getElementById("welcomeMsg").innerText = `Welcome, ${name}!`;
  }
}

// Logout user
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}
