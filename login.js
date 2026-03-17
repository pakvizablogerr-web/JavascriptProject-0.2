let phone    = document.querySelector("#phone");
let password = document.querySelector("#password");
let loginBtn = document.querySelector("#loginBtn");
let errorMsg = document.querySelector("#errorMsg");

loginBtn.addEventListener("click", () => {
  errorMsg.textContent = "";

  if (!phone.value.trim()) {
    errorMsg.textContent = "Phone number is required.";
    return;
  }
  if (!password.value.trim()) {
    errorMsg.textContent = "Password is required.";
    return;
  }

  fetch("https://rentcar.stepprojects.ge/api/Users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phoneNumber: phone.value,
      password: password.value,
    }),
  })
    .then((resp) => resp.json())
    .then((data) => {
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("firstName", data.firstName);
        localStorage.setItem("lastName", data.lastName);
        window.location.href = "index.html";
      } else {
        errorMsg.textContent = "Wrong phone number or password.";
      }
    });
});