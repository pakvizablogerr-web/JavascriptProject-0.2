let firstName  = document.querySelector("#firstName");
let lastName   = document.querySelector("#lastName");
let email      = document.querySelector("#email");
let phone      = document.querySelector("#phone");
let password   = document.querySelector("#password");
let registerBtn = document.querySelector("#registerBtn");
let errorMsg   = document.querySelector("#errorMsg");

registerBtn.addEventListener("click", () => {
  errorMsg.textContent = "";

  if (!firstName.value.trim()) {
    errorMsg.textContent = "First name is required.";
    return;
  }
  if (!lastName.value.trim()) {
    errorMsg.textContent = "Last name is required.";
    return;
  }
  if (!email.value.trim()) {
    errorMsg.textContent = "Email is required.";
    return;
  }
  if (!email.value.includes("@") || !email.value.includes(".")) {
    errorMsg.textContent = "Please enter a valid email (e.g. name@gmail.com).";
    return;
  }
  if (!phone.value.trim()) {
    errorMsg.textContent = "Phone number is required.";
    return;
  }
  if (!password.value.trim()) {
    errorMsg.textContent = "Password is required.";
    return;
  }

  fetch("https://rentcar.stepprojects.ge/api/Users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phoneNumber: phone.value,
      password: password.value,
      email: email.value,
      firstName: firstName.value,
      lastName: lastName.value,
      role: "User",
    }),
  })
    .then((resp) => resp.text())
    .then((data) => {
      if (data === "User already exists") {
        errorMsg.textContent = "This phone number is already registered. Please login.";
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
        .then((loginData) => {
          if (loginData.token) {
            localStorage.setItem("token", loginData.token);
            localStorage.setItem("firstName", loginData.firstName);
            localStorage.setItem("lastName", loginData.lastName);
            window.location.href = "index.html";
          } else {
            window.location.href = "login.html";
          }
        });
    });
});