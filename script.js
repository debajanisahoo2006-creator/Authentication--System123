let isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
    window.location.href = "index.html";
}

let user = JSON.parse(localStorage.getItem("user"));

document.getElementById("user").innerText = "Hello, " + user.name;

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}