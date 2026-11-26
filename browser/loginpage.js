document.getElementById("loginBtn").addEventListener("click", function () {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const message = document.getElementById("message");
  const validUser = "ilan";
  const validPass = "1234";
  if (user === validUser && pass === validPass) {
    message.textContent = "Valid login!";
  } else {
    message.textContent = "Invalid username.";
  }
});
