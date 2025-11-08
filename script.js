function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user && pass) {
    alert("Login successful!");
    window.location.href = "home.html";
  } else {
    alert("Please enter both username and password");
  }
}

function logout() {
  alert("Logged out successfully!");
}

function addToCart(item) {
  alert(item + " added to cart!");
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("message").value;
  if (!name || !email || !msg) {
    alert("Please fill all fields");
    return false;
  } else {
    alert("Thank you for contacting us!");
    return true;
  }
}
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user && pass) {
    alert("Login successful!");
    window.location.href = "home.html";
  } else {
    alert("Please enter both username and password");
  }
}

function logout() {
  alert("Logged out successfully!");
}

function addToCart(item) {
  alert(item + " added to cart!");
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("message").value;
  if (!name || !email || !msg) {
    alert("Please fill all fields");
    return false;
  } else {
    alert("Thank you for contacting us!");
    return true;
  }
}


