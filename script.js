const API = "http://localhost:3000";

function signup() {
  fetch(API + "/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: sname.value,
      email: semail.value,
      password: spassword.value
    })
  }).then(() => {
    alert("Signup successful");
    location.href = "login.html";
  });
}

function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success){
      localStorage.setItem("user", email.value);
      location.href = "index.html";
    } else {
      alert("Invalid Login");
    }
  });
}

function logout(){
  localStorage.clear();
  location.href = "login.html";
}
function logout() {
  localStorage.removeItem("user");   // remove logged user
  alert("Logged out successfully");
  window.location.href = "signup.html"; // go back to signup page
}
