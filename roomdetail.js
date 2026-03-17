let sliderImg      = document.querySelector("#sliderImg");
let sliderDots     = document.querySelector("#sliderDots");
let sliderPrev     = document.querySelector("#sliderPrev");
let sliderNext     = document.querySelector("#sliderNext");
let detailRoomName = document.querySelector("#detailRoomName");
let detailPrice    = document.querySelector("#detailPrice");
let checkIn        = document.querySelector("#checkIn");
let checkOut       = document.querySelector("#checkOut");
let guestName      = document.querySelector("#guestName");
let guestPhone     = document.querySelector("#guestPhone");
let bookBtn        = document.querySelector("#bookBtn");

let id = window.location.search.split("=")[1];
let images = [];
let currentImg = 0;

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/" + id)
  .then((resp) => resp.json())
  .then((data) => {
    displayRoom(data);
  });

function displayRoom(room) {
  detailRoomName.textContent = room.name;
  detailPrice.textContent = "€ " + room.pricePerNight;

  images = room.images || [];

  if (images.length > 0) {
    sliderImg.src = images[0].source;

    images.forEach((img, i) => {
      let dot = document.createElement("span");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.addEventListener("click", () => {
        goToSlide(i);
      });
      sliderDots.appendChild(dot);
    });
  }
}

sliderPrev.addEventListener("click", () => {
  if (currentImg > 0) {
    goToSlide(currentImg - 1);
  } else {
    goToSlide(images.length - 1);
  }
});

sliderNext.addEventListener("click", () => {
  if (currentImg < images.length - 1) {
    goToSlide(currentImg + 1);
  } else {
    goToSlide(0);
  }
});

function goToSlide(index) {
  currentImg = index;
  sliderImg.src = images[index].source;

  let dots = document.querySelectorAll(".dot");
  dots.forEach((d) => d.classList.remove("active"));
  dots[index].classList.add("active");
}

bookBtn.addEventListener("click", () => {

  let token = localStorage.getItem("token");
  if (!token) {
    alert("You need to login first to book a room!");
    window.location.href = "login.html";
    return;
  }

  if (!guestName.value.trim()) {
    alert("Please enter your name.");
    return;
  }
  if (!checkIn.value || !checkOut.value) {
    alert("Please select check-in and check-out dates.");
    return;
  }
  if (checkOut.value <= checkIn.value) {
    alert("Check-out must be after check-in.");
    return;
  }

  fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      roomId: parseInt(id),
      guestName: guestName.value.trim(),
      checkIn: checkIn.value,
      checkOut: checkOut.value,
    }),
  })
    .then((resp) => {
      if (resp.ok) {
        alert("Booking confirmed!");
        window.location.href = "booked.html";
      } else {
        alert("Booking failed. Please try again.");
      }
    });
});